import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface OpenRouterModel {
  id: string;
  name: string;
  created: number;
  description: string;
  context_length: number;
  architecture: {
    modality: string;
    tokenizer: string;
    instruct_type: string | null;
  };
  pricing: {
    prompt: string;
    completion: string;
    image?: string;
    request?: string;
  };
  top_provider: {
    context_length: number;
    max_completion_tokens: number;
    is_moderated: boolean;
  };
  per_request_limits: {
    prompt_tokens: number;
    completion_tokens: number;
  } | null;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OPENROUTER_API_KEY is not set');
    }

    const response = await fetch('https://openrouter.ai/api/v1/models', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://gkwtpkzeopcowenvggqz.supabase.co',
        'X-Title': 'AI Data Processor Models'
      }
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const models = data.data as OpenRouterModel[];
    
    // Transform models to our format
    const transformedModels = models
      .filter(model => model.architecture.modality.includes('text'))
      .map(model => ({
        id: model.id,
        name: model.name,
        provider: model.id.split('/')[0],
        pricing: {
          prompt: parseFloat(model.pricing.prompt) * 1000000, // Convert to per million tokens
          completion: parseFloat(model.pricing.completion) * 1000000
        },
        context_length: model.context_length,
        modalities: model.architecture.modality.split(',').map(m => m.trim()),
        is_free: (parseFloat(model.pricing.prompt) === 0 && parseFloat(model.pricing.completion) === 0),
        has_internet_access: model.name.toLowerCase().includes('online') || 
                            model.name.toLowerCase().includes('search') ||
                            model.description?.toLowerCase().includes('internet') ||
                            model.description?.toLowerCase().includes('search') ||
                            model.id.includes('perplexity'),
        description: model.description
      }))
      .sort((a, b) => {
        // Sort by: free first, then by name
        if (a.is_free && !b.is_free) return -1;
        if (!a.is_free && b.is_free) return 1;
        return a.name.localeCompare(b.name);
      });

    return new Response(JSON.stringify({ 
      success: true, 
      models: transformedModels
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in openrouter-models function:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
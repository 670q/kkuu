import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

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

    const { text, type = 'extract_universities', model = 'anthropic/claude-3.5-haiku' } = await req.json();
    
    let systemPrompt = '';
    
    if (type === 'extract_universities') {
      systemPrompt = `أنت خبير في استخراج بيانات الجامعات. استخرج من النص المعطى معلومات الجامعات بصيغة JSON. 
      
      يجب أن يكون الناتج مصفوفة من كائنات JSON بالصيغة التالية:
      {
        "name": "اسم الجامعة",
        "name_en": "English Name (إذا متوفر)",
        "city": "المدينة",
        "region": "المنطقة (إذا متوفر)", 
        "website": "الموقع الإلكتروني (إذا متوفر)",
        "students_count": عدد الطلاب (رقم),
        "professors_count": عدد الأساتذة (رقم),
        "ranking": الترتيب (رقم إذا متوفر)
      }
      
      - استخرج فقط الجامعات الواضحة والمحددة
      - لا تضع بيانات مفترضة إذا لم تكن واضحة في النص
      - إذا لم تجد معلومات كافية، أرجع مصفوفة فارغة []
      - لا تضع أي تفسيرات، فقط JSON`;
    } else if (type === 'extract_professors') {
      systemPrompt = `أنت خبير في استخراج بيانات الأساتذة والدكاترة. استخرج من النص المعطى معلومات الدكاترة بصيغة JSON.
      
      يجب أن يكون الناتج مصفوفة من كائنات JSON بالصيغة التالية:
      {
        "name": "اسم الدكتور كاملاً",
        "name_en": "English Name (إذا متوفر)",
        "title": "اللقب العلمي (دكتور، أستاذ، أستاذ مساعد، إلخ)",
        "email": "البريد الإلكتروني (إذا متوفر)",
        "office": "المكتب (إذا متوفر)",
        "office_hours": "ساعات المكتب (إذا متوفر)",
        "bio": "السيرة الذاتية أو الوصف (إذا متوفر)",
        "subjects": ["قائمة بالمواد التي يدرسها"],
        "university": "اسم الجامعة",
        "college": "اسم الكلية",
        "department": "اسم القسم",
        "difficulty_level": "مستوى الصعوبة (سهل/متوسط/صعب) - إذا متوفر"
      }
      
      - استخرج فقط الأساتذة الواضحين والمحددين
      - لا تضع بيانات مفترضة إذا لم تكن واضحة في النص  
      - إذا لم تجد معلومات كافية، أرجع مصفوفة فارغة []
      - لا تضع أي تفسيرات، فقط JSON`;
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://gkwtpkzeopcowenvggqz.supabase.co',
        'X-Title': 'AI Data Processor'
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: text }
        ],
        temperature: 0.2,
        max_tokens: 4000
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const extractedContent = data.choices[0].message.content;
    
    console.log('AI extracted content:', extractedContent);
    
    // محاولة تحليل JSON
    let extractedData;
    try {
      extractedData = JSON.parse(extractedContent);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.log('Raw content:', extractedContent);
      
      // محاولة استخراج JSON من النص
      const jsonMatch = extractedContent.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        extractedData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('فشل في تحليل الاستجابة من الذكاء الاصطناعي');
      }
    }

    return new Response(JSON.stringify({ 
      success: true, 
      data: extractedData,
      type: type
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in AI data processor:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
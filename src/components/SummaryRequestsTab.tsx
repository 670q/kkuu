import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, ExternalLink, FileText, Clock, User, Building, GraduationCap } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface SummaryRequest {
  id: string;
  title: string;
  description?: string;
  subject: string;
  file_url?: string;
  file_name?: string;
  link_url?: string;
  status: string;
  admin_notes?: string;
  created_at: string;
  uploaded_by: string;
  university_id: string;
  college_id: string;
  department_id: string;
  universities?: { name: string } | null;
  colleges?: { name: string } | null;
  departments?: { name: string } | null;
}

interface SummaryRequestsTabProps {
  onApprovalSuccess?: () => void;
}

const SummaryRequestsTab = ({ onApprovalSuccess }: SummaryRequestsTabProps) => {
  const [requests, setRequests] = useState<SummaryRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [adminNotes, setAdminNotes] = useState<{ [key: string]: string }>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchRequests();
  }, []);

  const approveAllRequests = async () => {
    if (!confirm('هل أنت متأكد من قبول جميع طلبات الملخصات المعلقة؟')) return;

    try {
      const pendingRequests = requests.filter(r => r.status === 'pending');

      // إضافة جميع الملخصات
      for (const request of pendingRequests) {
        await supabase
          .from('summaries')
          .insert([{
            title: request.title,
            description: request.description,
            subject: request.subject,
            file_url: request.file_url,
            file_name: request.file_name,
            link_url: request.link_url,
            university_id: request.university_id,
            college_id: request.college_id,
            department_id: request.department_id,
            uploaded_by: request.uploaded_by,
            is_approved: true
          }]);
      }

      // تحديث حالة جميع الطلبات
      const { error } = await supabase
        .from('summary_requests')
        .update({ status: 'approved' })
        .eq('status', 'pending');

      if (error) throw error;

      toast({
        title: 'تم قبول جميع الطلبات',
        description: `تم إضافة ${pendingRequests.length} ملخص بنجاح`
      });

      fetchRequests();
      onApprovalSuccess?.();
    } catch (error) {
      console.error('Error approving all requests:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في قبول بعض الطلبات',
        variant: 'destructive'
      });
    }
  };

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('summary_requests')
        .select(`
          *,
          universities (name),
          colleges (name),
          departments (name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests((data || []) as unknown as SummaryRequest[]);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (request: SummaryRequest) => {
    try {
      // إضافة الملخص إلى جدول الملخصات المعتمدة
      const { error: insertError } = await supabase
        .from('summaries')
        .insert([{
          title: request.title,
          description: request.description,
          subject: request.subject,
          file_url: request.file_url,
          file_name: request.file_name,
          link_url: request.link_url,
          university_id: request.university_id,
          college_id: request.college_id,
          department_id: request.department_id,
          uploaded_by: request.uploaded_by,
          is_approved: true
        }]);

      if (insertError) throw insertError;

      // تحديث حالة الطلب
      const { error: updateError } = await supabase
        .from('summary_requests')
        .update({ 
          status: 'approved',
          admin_notes: adminNotes[request.id] || null
        })
        .eq('id', request.id);

      if (updateError) throw updateError;

      setRequests(prev => prev.map(r => 
        r.id === request.id 
          ? { ...r, status: 'approved', admin_notes: adminNotes[request.id] || null }
          : r
      ));

      toast({
        title: "تم قبول الطلب",
        description: "تم إضافة الملخص إلى الموقع"
      });

      onApprovalSuccess?.();
    } catch (error) {
      toast({
        title: "خطأ في قبول الطلب",
        description: "حدث خطأ أثناء معالجة الطلب",
        variant: "destructive"
      });
    }
  };

  const handleReject = async (request: SummaryRequest) => {
    try {
      const { error } = await supabase
        .from('summary_requests')
        .update({ 
          status: 'rejected',
          admin_notes: adminNotes[request.id] || null
        })
        .eq('id', request.id);

      if (error) throw error;

      setRequests(prev => prev.map(r => 
        r.id === request.id 
          ? { ...r, status: 'rejected', admin_notes: adminNotes[request.id] || null }
          : r
      ));

      toast({
        title: "تم رفض الطلب",
        description: "تم رفض طلب الملخص"
      });
    } catch (error) {
      toast({
        title: "خطأ في رفض الطلب",
        description: "حدث خطأ أثناء معالجة الطلب",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="flex items-center gap-1"><Clock className="w-3 h-3" />في الانتظار</Badge>;
      case 'approved':
        return <Badge variant="default" className="flex items-center gap-1 bg-green-600"><CheckCircle className="w-3 h-3" />مقبول</Badge>;
      case 'rejected':
        return <Badge variant="destructive" className="flex items-center gap-1"><XCircle className="w-3 h-3" />مرفوض</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  if (loading) {
    return <div className="text-center py-8">جاري تحميل طلبات الملخصات...</div>;
  }

  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">طلبات رفع الملخصات</h2>
          <div className="text-sm text-muted-foreground">
            إجمالي الطلبات: {requests.length}
          </div>
        </div>
        {pendingRequestsCount > 0 && (
          <Button 
            onClick={approveAllRequests}
            className="bg-gradient-primary hover:opacity-90"
          >
            <CheckCircle className="h-4 w-4 ml-2" />
            قبول الكل ({pendingRequestsCount})
          </Button>
        )}
      </div>

      <div className="grid gap-6">
        {requests.map((request) => (
          <Card key={request.id} className="border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{request.title}</CardTitle>
                  <CardDescription className="mt-2">
                    {request.description}
                  </CardDescription>
                </div>
                {getStatusBadge(request.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">المرسل:</span>
                    <span>{request.uploaded_by}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">المادة:</span>
                    <span>{request.subject}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">الجامعة:</span>
                    <span>{request.universities?.name || 'غير محدد'}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">الكلية:</span>
                    <span>{request.colleges?.name || 'غير محدد'}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">القسم:</span>
                    <span>{request.departments?.name || 'غير محدد'}</span>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    تاريخ الطلب: {new Date(request.created_at).toLocaleString('ar')}
                  </div>
                </div>

                <div className="space-y-4">
                  {request.link_url && (
                    <div>
                      <span className="text-sm font-medium">الرابط:</span>
                      <div className="mt-1">
                        <Button variant="outline" size="sm" asChild>
                          <a href={request.link_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 ml-2" />
                            فتح الرابط
                          </a>
                        </Button>
                      </div>
                    </div>
                  )}

                  {request.file_url && (
                    <div>
                      <span className="text-sm font-medium">الملف:</span>
                      <div className="mt-1">
                        <Button variant="outline" size="sm" asChild>
                          <a href={request.file_url} target="_blank" rel="noopener noreferrer">
                            <FileText className="w-4 h-4 ml-2" />
                            {request.file_name || 'تحميل الملف'}
                          </a>
                        </Button>
                      </div>
                    </div>
                  )}

                  {request.status === 'pending' && (
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor={`notes-${request.id}`}>ملاحظات (اختياري)</Label>
                        <Textarea
                          id={`notes-${request.id}`}
                          value={adminNotes[request.id] || ''}
                          onChange={(e) => setAdminNotes(prev => ({ ...prev, [request.id]: e.target.value }))}
                          placeholder="إضافة ملاحظات للطالب..."
                          rows={2}
                        />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleApprove(request)}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 ml-2" />
                          قبول
                        </Button>
                        <Button 
                          onClick={() => handleReject(request)}
                          variant="destructive"
                          className="flex-1"
                        >
                          <XCircle className="w-4 h-4 ml-2" />
                          رفض
                        </Button>
                      </div>
                    </div>
                  )}

                  {request.admin_notes && (
                    <div className="p-3 bg-muted rounded-lg">
                      <span className="text-sm font-medium">ملاحظات الإدارة:</span>
                      <p className="text-sm mt-1">{request.admin_notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {requests.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">لا توجد طلبات</h3>
            <p className="text-muted-foreground">
              لم يتم استلام أي طلبات لرفع الملخصات بعد
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryRequestsTab;
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  UserPlus, 
  Check, 
  X, 
  Eye, 
  Calendar,
  User,
  GraduationCap,
  Building,
  BookOpen
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Label } from '@/components/ui/label';

export const ProfessorRequestsTab = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadRequests();
  }, []);

  const approveAllRequests = async () => {
    if (!confirm('هل أنت متأكد من قبول جميع طلبات الدكاترة المعلقة؟')) return;

    setIsProcessing(true);
    try {
      const pendingRequests = requests.filter(r => r.status === 'pending');
      
      // إضافة جميع الدكاترة
      for (const request of pendingRequests) {
        await supabase
          .from('professors')
          .insert([{
            name: request.name,
            name_en: request.name_en,
            title: request.title,
            email: request.email,
            office: request.office,
            office_hours: request.office_hours,
            bio: request.bio,
            subjects: request.subjects,
            difficulty_level: request.difficulty_level,
            department_id: request.department_id
          }]);
      }

      // تحديث حالة جميع الطلبات
      const { error } = await supabase
        .from('professor_requests')
        .update({ 
          status: 'approved',
          updated_at: new Date().toISOString()
        })
        .eq('status', 'pending');

      if (error) throw error;

      toast({
        title: 'تم قبول جميع الطلبات',
        description: `تم إضافة ${pendingRequests.length} دكتور بنجاح`
      });

      loadRequests();
    } catch (error) {
      console.error('Error approving all requests:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في قبول بعض الطلبات',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const loadRequests = async () => {
    try {
      const { data: requests, error: requestsError } = await supabase
        .from('professor_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (requestsError) throw requestsError;

      // Get related data separately for better type safety
      const requestsWithDetails = await Promise.all(
        (requests || []).map(async (request) => {
          const [profileData, universityData, collegeData, departmentData] = await Promise.all([
            supabase.from('profiles').select('full_name, email').eq('id', request.requested_by).single(),
            supabase.from('universities').select('name').eq('id', request.university_id).single(),
            supabase.from('colleges').select('name').eq('id', request.college_id).single(),
            supabase.from('departments').select('name').eq('id', request.department_id).single()
          ]);

          return {
            ...request,
            profile: profileData.data,
            university: universityData.data,
            college: collegeData.data,
            department: departmentData.data
          };
        })
      );

      setRequests(requestsWithDetails);
    } catch (error) {
      console.error('Error loading professor requests:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في تحميل طلبات الدكاترة',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateRequestStatus = async (requestId: string, status: 'approved' | 'rejected', notes?: string) => {
    setIsProcessing(true);
    try {
      // إذا تم قبول الطلب، أضف الدكتور إلى جدول الأساتذة
      if (status === 'approved') {
        const request = requests.find(r => r.id === requestId);
        if (request) {
          // إدراج الدكتور الجديد
          const { error: professorError } = await supabase
            .from('professors')
            .insert([{
              name: request.name,
              name_en: request.name_en,
              title: request.title,
              email: request.email,
              office: request.office,
              office_hours: request.office_hours,
              bio: request.bio,
              subjects: request.subjects,
              difficulty_level: request.difficulty_level,
              department_id: request.department_id
            }]);

          if (professorError) throw professorError;
        }
      }

      // تحديث حالة الطلب
      const { error } = await supabase
        .from('professor_requests')
        .update({ 
          status, 
          admin_notes: notes,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId);

      if (error) throw error;

      toast({
        title: status === 'approved' ? 'تم قبول الطلب' : 'تم رفض الطلب',
        description: status === 'approved' 
          ? 'تم إضافة الدكتور بنجاح إلى قاعدة البيانات'
          : 'تم رفض طلب إضافة الدكتور',
      });

      loadRequests();
      setSelectedRequest(null);
      setAdminNotes('');
    } catch (error) {
      console.error('Error updating request status:', error);
      toast({
        title: 'خطأ',
        description: 'فشل في تحديث حالة الطلب',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary">قيد المراجعة</Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-100 text-green-800">مقبول</Badge>;
      case 'rejected':
        return <Badge variant="destructive">مرفوض</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>جاري تحميل طلبات الدكاترة...</p>
        </div>
      </div>
    );
  }

  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            طلبات إضافة الدكاترة ({requests.length})
          </CardTitle>
          {pendingRequestsCount > 0 && (
            <Button 
              onClick={approveAllRequests}
              disabled={isProcessing}
              className="bg-gradient-primary hover:opacity-90"
            >
              <Check className="h-4 w-4 ml-2" />
              قبول الكل ({pendingRequestsCount})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {requests.length === 0 ? (
          <div className="text-center py-8">
            <UserPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">لا توجد طلبات إضافة دكاترة</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم الدكتور</TableHead>
                  <TableHead>الجامعة/الكلية/القسم</TableHead>
                  <TableHead>مقدم الطلب</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>تاريخ الطلب</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{request.name}</div>
                        <div className="text-sm text-muted-foreground">{request.title}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{request.university?.name || 'غير محدد'}</div>
                        <div className="text-muted-foreground">{request.college?.name || 'غير محدد'}</div>
                        <div className="text-muted-foreground">{request.department?.name || 'غير محدد'}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{request.profile?.full_name || 'غير محدد'}</div>
                        <div className="text-muted-foreground">{request.profile?.email || 'غير محدد'}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(request.created_at).toLocaleDateString('ar-SA')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedRequest(request)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>تفاصيل طلب إضافة الدكتور</DialogTitle>
                            </DialogHeader>
                            
                            {selectedRequest && (
                              <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">اسم الدكتور</Label>
                                    <p className="text-sm">{selectedRequest.name}</p>
                                  </div>
                                  {selectedRequest.name_en && (
                                    <div>
                                      <Label className="text-sm font-medium">الاسم بالإنجليزية</Label>
                                      <p className="text-sm">{selectedRequest.name_en}</p>
                                    </div>
                                  )}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">اللقب العلمي</Label>
                                    <p className="text-sm">{selectedRequest.title}</p>
                                  </div>
                                  {selectedRequest.email && (
                                    <div>
                                      <Label className="text-sm font-medium">البريد الإلكتروني</Label>
                                      <p className="text-sm">{selectedRequest.email}</p>
                                    </div>
                                  )}
                                </div>

                                <div className="space-y-2">
                                  <Label className="text-sm font-medium">الجامعة والكلية والقسم</Label>
                                  <div className="text-sm space-y-1">
                                    <div className="flex items-center gap-2">
                                      <GraduationCap className="h-4 w-4" />
                                      {selectedRequest.university?.name || 'غير محدد'}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Building className="h-4 w-4" />
                                      {selectedRequest.college?.name || 'غير محدد'}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <BookOpen className="h-4 w-4" />
                                      {selectedRequest.department?.name || 'غير محدد'}
                                    </div>
                                  </div>
                                </div>

                                {selectedRequest.subjects && selectedRequest.subjects.length > 0 && (
                                  <div>
                                    <Label className="text-sm font-medium">المواد</Label>
                                    <p className="text-sm">{selectedRequest.subjects.join(', ')}</p>
                                  </div>
                                )}

                                {selectedRequest.bio && (
                                  <div>
                                    <Label className="text-sm font-medium">نبذة عن الدكتور</Label>
                                    <p className="text-sm">{selectedRequest.bio}</p>
                                  </div>
                                )}

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">مستوى الصعوبة</Label>
                                    <p className="text-sm">{selectedRequest.difficulty_level}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">مقدم الطلب</Label>
                                    <p className="text-sm">{selectedRequest.profile?.full_name || 'غير محدد'}</p>
                                  </div>
                                </div>

                                {selectedRequest.admin_notes && (
                                  <div>
                                    <Label className="text-sm font-medium">ملاحظات الإدارة</Label>
                                    <p className="text-sm">{selectedRequest.admin_notes}</p>
                                  </div>
                                )}

                                {selectedRequest.status === 'pending' && (
                                  <div className="space-y-4 pt-4 border-t">
                                    <div>
                                      <Label htmlFor="admin-notes">ملاحظات الإدارة (اختيارية)</Label>
                                      <Textarea
                                        id="admin-notes"
                                        value={adminNotes}
                                        onChange={(e) => setAdminNotes(e.target.value)}
                                        placeholder="اكتب ملاحظات إضافية..."
                                        rows={3}
                                      />
                                    </div>
                                    
                                    <div className="flex gap-2">
                                      <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                          <Button className="flex-1" disabled={isProcessing}>
                                            <Check className="h-4 w-4 mr-2" />
                                            قبول الطلب
                                          </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                          <AlertDialogHeader>
                                            <AlertDialogTitle>تأكيد قبول الطلب</AlertDialogTitle>
                                            <AlertDialogDescription>
                                              هل أنت متأكد من قبول طلب إضافة الدكتور "{selectedRequest.name}"؟ 
                                              سيتم إضافة الدكتور إلى قاعدة البيانات.
                                            </AlertDialogDescription>
                                          </AlertDialogHeader>
                                          <AlertDialogFooter>
                                            <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                            <AlertDialogAction
                                              onClick={() => updateRequestStatus(selectedRequest.id, 'approved', adminNotes)}
                                            >
                                              تأكيد القبول
                                            </AlertDialogAction>
                                          </AlertDialogFooter>
                                        </AlertDialogContent>
                                      </AlertDialog>

                                      <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                          <Button variant="destructive" className="flex-1" disabled={isProcessing}>
                                            <X className="h-4 w-4 mr-2" />
                                            رفض الطلب
                                          </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                          <AlertDialogHeader>
                                            <AlertDialogTitle>تأكيد رفض الطلب</AlertDialogTitle>
                                            <AlertDialogDescription>
                                              هل أنت متأكد من رفض طلب إضافة الدكتور "{selectedRequest.name}"؟
                                            </AlertDialogDescription>
                                          </AlertDialogHeader>
                                          <AlertDialogFooter>
                                            <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                            <AlertDialogAction
                                              onClick={() => updateRequestStatus(selectedRequest.id, 'rejected', adminNotes)}
                                            >
                                              تأكيد الرفض
                                            </AlertDialogAction>
                                          </AlertDialogFooter>
                                        </AlertDialogContent>
                                      </AlertDialog>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
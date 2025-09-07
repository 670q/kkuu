import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Link2, FileText } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface University {
  id: string;
  name: string;
}

interface College {
  id: string;
  name: string;
  university_id: string;
}

interface Department {
  id: string;
  name: string;
  college_id: string;
}

interface SummaryUploadDialogProps {
  onSubmitSuccess?: () => void;
}

const SummaryUploadDialog = ({ onSubmitSuccess }: SummaryUploadDialogProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [universities, setUniversities] = useState<University[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredColleges, setFilteredColleges] = useState<College[]>([]);
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>([]);
  const [uploadType, setUploadType] = useState<'file' | 'link'>('link');
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    university_id: '',
    college_id: '',
    department_id: '',
    file_url: '',
    file_name: '',
    link_url: ''
  });

  useEffect(() => {
    fetchUniversities();
    fetchColleges();
    fetchDepartments();
  }, []);

  useEffect(() => {
    if (formData.university_id) {
      const filtered = colleges.filter(college => college.university_id === formData.university_id);
      setFilteredColleges(filtered);
      setFormData(prev => ({ ...prev, college_id: '', department_id: '' }));
    }
  }, [formData.university_id, colleges]);

  useEffect(() => {
    if (formData.college_id) {
      const filtered = departments.filter(dept => dept.college_id === formData.college_id);
      setFilteredDepartments(filtered);
      setFormData(prev => ({ ...prev, department_id: '' }));
    }
  }, [formData.college_id, departments]);

  const fetchUniversities = async () => {
    const { data } = await supabase.from('universities').select('id, name').order('name');
    if (data) setUniversities(data);
  };

  const fetchColleges = async () => {
    const { data } = await supabase.from('colleges').select('id, name, university_id').order('name');
    if (data) setColleges(data);
  };

  const fetchDepartments = async () => {
    const { data } = await supabase.from('departments').select('id, name, college_id').order('name');
    if (data) setDepartments(data);
  };

  const handleFileUpload = async (file: File) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('summaries')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('summaries')
        .getPublicUrl(filePath);

      setFormData(prev => ({
        ...prev,
        file_url: publicUrl,
        file_name: file.name
      }));

      toast({
        title: "تم رفع الملف بنجاح",
        description: "تم رفع الملف إلى النظام"
      });
    } catch (error) {
      toast({
        title: "خطأ في رفع الملف",
        description: "حدث خطأ أثناء رفع الملف",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('يجب تسجيل الدخول أولاً');

      const requestData = {
        title: formData.title,
        description: formData.description,
        subject: formData.subject,
        university_id: formData.university_id,
        college_id: formData.college_id,
        department_id: formData.department_id,
        uploaded_by: user.id,
        ...(uploadType === 'file' 
          ? { file_url: formData.file_url, file_name: formData.file_name }
          : { link_url: formData.link_url }
        )
      };

      const { error } = await supabase
        .from('summary_requests')
        .insert([requestData]);

      if (error) throw error;

      toast({
        title: "تم إرسال الطلب بنجاح",
        description: "سيتم مراجعة طلبك من قبل الإدارة"
      });

      setOpen(false);
      onSubmitSuccess?.();
      setFormData({
        title: '',
        description: '',
        subject: '',
        university_id: '',
        college_id: '',
        department_id: '',
        file_url: '',
        file_name: '',
        link_url: ''
      });
    } catch (error: any) {
      toast({
        title: "خطأ في إرسال الطلب",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg">
          <Upload className="w-4 h-4 ml-2" />
          رفع ملخص جديد
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>رفع ملخص جديد</DialogTitle>
          <DialogDescription>
            املأ البيانات المطلوبة لرفع ملخصك. سيتم مراجعة الطلب من قبل الإدارة.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant={uploadType === 'link' ? 'default' : 'outline'}
              onClick={() => setUploadType('link')}
              className="flex items-center gap-2"
            >
              <Link2 className="w-4 h-4" />
              رابط
            </Button>
            <Button
              type="button"
              variant={uploadType === 'file' ? 'default' : 'outline'}
              onClick={() => setUploadType('file')}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              ملف
            </Button>
          </div>

          <div>
            <Label htmlFor="title">عنوان الملخص *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">وصف الملخص</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="subject">المادة *</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="مثال: الرياضيات 101"
              required
            />
          </div>

          <div>
            <Label htmlFor="university">الجامعة *</Label>
            <Select
              value={formData.university_id}
              onValueChange={(value) => setFormData(prev => ({ ...prev, university_id: value }))}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر الجامعة" />
              </SelectTrigger>
              <SelectContent>
                {universities.map((university) => (
                  <SelectItem key={university.id} value={university.id}>
                    {university.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="college">الكلية *</Label>
            <Select
              value={formData.college_id}
              onValueChange={(value) => setFormData(prev => ({ ...prev, college_id: value }))}
              required
              disabled={!formData.university_id}
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر الكلية" />
              </SelectTrigger>
              <SelectContent>
                {filteredColleges.map((college) => (
                  <SelectItem key={college.id} value={college.id}>
                    {college.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="department">القسم *</Label>
            <Select
              value={formData.department_id}
              onValueChange={(value) => setFormData(prev => ({ ...prev, department_id: value }))}
              required
              disabled={!formData.college_id}
            >
              <SelectTrigger>
                <SelectValue placeholder="اختر القسم" />
              </SelectTrigger>
              <SelectContent>
                {filteredDepartments.map((department) => (
                  <SelectItem key={department.id} value={department.id}>
                    {department.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {uploadType === 'link' ? (
            <div>
              <Label htmlFor="link_url">رابط الملخص *</Label>
              <Input
                id="link_url"
                type="url"
                value={formData.link_url}
                onChange={(e) => setFormData(prev => ({ ...prev, link_url: e.target.value }))}
                placeholder="https://example.com/summary.pdf"
                required
              />
            </div>
          ) : (
            <div>
              <Label htmlFor="file">رفع الملف *</Label>
              <Input
                id="file"
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                required={!formData.file_url}
              />
              {formData.file_name && (
                <p className="text-sm text-muted-foreground mt-1">
                  تم رفع: {formData.file_name}
                </p>
              )}
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? 'جاري الإرسال...' : 'إرسال الطلب'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SummaryUploadDialog;
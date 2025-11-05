export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      colleges: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          name_en: string | null
          university_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          name_en?: string | null
          university_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          name_en?: string | null
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "colleges_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          college_id: string
          created_at: string
          description: string | null
          id: string
          name: string
          name_en: string | null
          updated_at: string
        }
        Insert: {
          college_id: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          name_en?: string | null
          updated_at?: string
        }
        Update: {
          college_id?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          name_en?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
        ]
      }
      general_colleges: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          name_en: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          name_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          name_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      general_departments: {
        Row: {
          created_at: string
          description: string | null
          general_college_id: string
          id: string
          name: string
          name_en: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          general_college_id: string
          id?: string
          name: string
          name_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          general_college_id?: string
          id?: string
          name?: string
          name_en?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "general_departments_general_college_id_fkey"
            columns: ["general_college_id"]
            isOneToOne: false
            referencedRelation: "general_colleges"
            referencedColumns: ["id"]
          },
        ]
      }
      main_services: {
        Row: {
          created_at: string
          description: string
          display_order: number
          icon: string
          id: string
          is_active: boolean
          link: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          icon: string
          id?: string
          is_active?: boolean
          link: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          icon?: string
          id?: string
          is_active?: boolean
          link?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          is_active: boolean
          link_url: string | null
          message: string
          priority: number
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          message: string
          priority?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          message?: string
          priority?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      professor_requests: {
        Row: {
          admin_notes: string | null
          bio: string | null
          college_id: string
          created_at: string
          department_id: string
          difficulty_level: string | null
          email: string | null
          id: string
          name: string
          name_en: string | null
          office: string | null
          office_hours: string | null
          requested_by: string
          status: string
          subjects: string[] | null
          title: string | null
          university_id: string
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          bio?: string | null
          college_id: string
          created_at?: string
          department_id: string
          difficulty_level?: string | null
          email?: string | null
          id?: string
          name: string
          name_en?: string | null
          office?: string | null
          office_hours?: string | null
          requested_by: string
          status?: string
          subjects?: string[] | null
          title?: string | null
          university_id: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          bio?: string | null
          college_id?: string
          created_at?: string
          department_id?: string
          difficulty_level?: string | null
          email?: string | null
          id?: string
          name?: string
          name_en?: string | null
          office?: string | null
          office_hours?: string | null
          requested_by?: string
          status?: string
          subjects?: string[] | null
          title?: string | null
          university_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      professors: {
        Row: {
          bio: string | null
          created_at: string
          department_id: string
          difficulty_level: string | null
          email: string | null
          general_college_id: string | null
          general_department_id: string | null
          id: string
          image_url: string | null
          name: string
          name_en: string | null
          office: string | null
          office_hours: string | null
          rating_avg: number | null
          rating_count: number | null
          subjects: string[] | null
          title: string | null
          university_id: string | null
          updated_at: string
          would_take_again_percentage: number | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          department_id: string
          difficulty_level?: string | null
          email?: string | null
          general_college_id?: string | null
          general_department_id?: string | null
          id?: string
          image_url?: string | null
          name: string
          name_en?: string | null
          office?: string | null
          office_hours?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          subjects?: string[] | null
          title?: string | null
          university_id?: string | null
          updated_at?: string
          would_take_again_percentage?: number | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          department_id?: string
          difficulty_level?: string | null
          email?: string | null
          general_college_id?: string | null
          general_department_id?: string | null
          id?: string
          image_url?: string | null
          name?: string
          name_en?: string | null
          office?: string | null
          office_hours?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          subjects?: string[] | null
          title?: string | null
          university_id?: string | null
          updated_at?: string
          would_take_again_percentage?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "professors_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professors_general_college_id_fkey"
            columns: ["general_college_id"]
            isOneToOne: false
            referencedRelation: "general_colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professors_general_department_id_fkey"
            columns: ["general_department_id"]
            isOneToOne: false
            referencedRelation: "general_departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professors_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          is_admin: boolean | null
          university_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          is_admin?: boolean | null
          university_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_admin?: boolean | null
          university_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      ratings: {
        Row: {
          comment: string | null
          created_at: string
          difficulty: number | null
          id: string
          is_approved: boolean | null
          professor_id: string
          rating: number
          subject: string | null
          updated_at: string
          user_id: string
          would_take_again: boolean | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          difficulty?: number | null
          id?: string
          is_approved?: boolean | null
          professor_id: string
          rating: number
          subject?: string | null
          updated_at?: string
          user_id: string
          would_take_again?: boolean | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          difficulty?: number | null
          id?: string
          is_approved?: boolean | null
          professor_id?: string
          rating?: number
          subject?: string | null
          updated_at?: string
          user_id?: string
          would_take_again?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "ratings_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "professors"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          contact_number: string | null
          created_at: string
          description: string | null
          id: string
          price: number | null
          title: string
          updated_at: string
        }
        Insert: {
          contact_number?: string | null
          created_at?: string
          description?: string | null
          id?: string
          price?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          contact_number?: string | null
          created_at?: string
          description?: string | null
          id?: string
          price?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      summaries: {
        Row: {
          college_id: string
          created_at: string
          department_id: string
          description: string | null
          file_name: string | null
          file_url: string | null
          id: string
          is_approved: boolean
          link_url: string | null
          subject: string | null
          title: string
          university_id: string
          updated_at: string
          uploaded_by: string
        }
        Insert: {
          college_id: string
          created_at?: string
          department_id: string
          description?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_approved?: boolean
          link_url?: string | null
          subject?: string | null
          title: string
          university_id: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          college_id?: string
          created_at?: string
          department_id?: string
          description?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_approved?: boolean
          link_url?: string | null
          subject?: string | null
          title?: string
          university_id?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "summaries_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summaries_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "summaries_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      summary_requests: {
        Row: {
          admin_notes: string | null
          college_id: string
          created_at: string
          department_id: string
          description: string | null
          file_name: string | null
          file_url: string | null
          id: string
          link_url: string | null
          status: string
          subject: string
          title: string
          university_id: string
          updated_at: string
          uploaded_by: string
        }
        Insert: {
          admin_notes?: string | null
          college_id: string
          created_at?: string
          department_id: string
          description?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          link_url?: string | null
          status?: string
          subject: string
          title: string
          university_id: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          admin_notes?: string | null
          college_id?: string
          created_at?: string
          department_id?: string
          description?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          link_url?: string | null
          status?: string
          subject?: string
          title?: string
          university_id?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_summary_requests_college"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_summary_requests_department"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_summary_requests_university"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      universities: {
        Row: {
          city: string
          created_at: string
          id: string
          logo_url: string | null
          name: string
          name_en: string | null
          professors_count: number | null
          ranking: number | null
          region: string | null
          students_count: number | null
          updated_at: string
          website: string | null
        }
        Insert: {
          city: string
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          name_en?: string | null
          professors_count?: number | null
          ranking?: number | null
          region?: string | null
          students_count?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          name_en?: string | null
          professors_count?: number | null
          ranking?: number | null
          region?: string | null
          students_count?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_current_user_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

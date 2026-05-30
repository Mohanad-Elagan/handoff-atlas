export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      checkins: {
        Row: {
          client_id: string | null;
          created_at: string;
          id: string;
          item1: number;
          item10: number;
          item2: number;
          item3: number;
          item4: number;
          item5: number;
          item6: number;
          item7: number;
          item8: number;
          item9: number;
          open_response: string | null;
          primary_mechanism: string;
          recommended_action: string;
          risk_category: Database["public"]["Enums"]["risk_category"];
          risk_score: number;
          secondary_mechanism: string | null;
          stage: Database["public"]["Enums"]["pathway_stage"];
          trend: Database["public"]["Enums"]["trend_t"] | null;
        };
        Insert: {
          client_id?: string | null;
          created_at?: string;
          id?: string;
          item1: number;
          item10: number;
          item2: number;
          item3: number;
          item4: number;
          item5: number;
          item6: number;
          item7: number;
          item8: number;
          item9: number;
          open_response?: string | null;
          primary_mechanism: string;
          recommended_action: string;
          risk_category: Database["public"]["Enums"]["risk_category"];
          risk_score: number;
          secondary_mechanism?: string | null;
          stage: Database["public"]["Enums"]["pathway_stage"];
          trend?: Database["public"]["Enums"]["trend_t"] | null;
        };
        Update: {
          client_id?: string | null;
          created_at?: string;
          id?: string;
          item1?: number;
          item10?: number;
          item2?: number;
          item3?: number;
          item4?: number;
          item5?: number;
          item6?: number;
          item7?: number;
          item8?: number;
          item9?: number;
          open_response?: string | null;
          primary_mechanism?: string;
          recommended_action?: string;
          risk_category?: Database["public"]["Enums"]["risk_category"];
          risk_score?: number;
          secondary_mechanism?: string | null;
          stage?: Database["public"]["Enums"]["pathway_stage"];
          trend?: Database["public"]["Enums"]["trend_t"] | null;
        };
        Relationships: [
          {
            foreignKeyName: "checkins_client_id_fkey";
            columns: ["client_id"];
            isOneToOne: false;
            referencedRelation: "clients";
            referencedColumns: ["id"];
          },
        ];
      };
      clients: {
        Row: {
          assigned_clinician: string | null;
          created_at: string;
          display_id: string;
          id: string;
          stage: Database["public"]["Enums"]["pathway_stage"];
        };
        Insert: {
          assigned_clinician?: string | null;
          created_at?: string;
          display_id: string;
          id?: string;
          stage: Database["public"]["Enums"]["pathway_stage"];
        };
        Update: {
          assigned_clinician?: string | null;
          created_at?: string;
          display_id?: string;
          id?: string;
          stage?: Database["public"]["Enums"]["pathway_stage"];
        };
        Relationships: [];
      };
      clinician_notes: {
        Row: {
          author_label: string;
          client_id: string;
          created_at: string;
          id: string;
          note_text: string;
        };
        Insert: {
          author_label?: string;
          client_id: string;
          created_at?: string;
          id?: string;
          note_text: string;
        };
        Update: {
          author_label?: string;
          client_id?: string;
          created_at?: string;
          id?: string;
          note_text?: string;
        };
        Relationships: [
          {
            foreignKeyName: "clinician_notes_client_id_fkey";
            columns: ["client_id"];
            isOneToOne: false;
            referencedRelation: "clients";
            referencedColumns: ["id"];
          },
        ];
      };
      followups: {
        Row: {
          action_type: string;
          client_id: string;
          completed: boolean;
          completed_at: string | null;
          created_at: string;
          id: string;
        };
        Insert: {
          action_type: string;
          client_id: string;
          completed?: boolean;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
        };
        Update: {
          action_type?: string;
          client_id?: string;
          completed?: boolean;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "followups_client_id_fkey";
            columns: ["client_id"];
            isOneToOne: false;
            referencedRelation: "clients";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      pathway_stage:
        | "pre_clinical"
        | "counseling"
        | "active_clinical"
        | "referral_transition"
        | "post_clinical";
      risk_category: "low" | "moderate" | "high";
      trend_t: "improving" | "stable" | "worsening";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      pathway_stage: [
        "pre_clinical",
        "counseling",
        "active_clinical",
        "referral_transition",
        "post_clinical",
      ],
      risk_category: ["low", "moderate", "high"],
      trend_t: ["improving", "stable", "worsening"],
    },
  },
} as const;

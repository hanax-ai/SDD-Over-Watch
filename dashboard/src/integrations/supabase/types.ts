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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      evidence_links: {
        Row: {
          id: string
          label: string
          raid_item_id: string | null
          roadmap_item_id: string | null
          source_commit: string | null
          source_path: string | null
          source_repo: string | null
          url: string | null
        }
        Insert: {
          id?: string
          label: string
          raid_item_id?: string | null
          roadmap_item_id?: string | null
          source_commit?: string | null
          source_path?: string | null
          source_repo?: string | null
          url?: string | null
        }
        Update: {
          id?: string
          label?: string
          raid_item_id?: string | null
          roadmap_item_id?: string | null
          source_commit?: string | null
          source_path?: string | null
          source_repo?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evidence_links_raid_item_id_fkey"
            columns: ["raid_item_id"]
            isOneToOne: false
            referencedRelation: "raid_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_links_roadmap_item_id_fkey"
            columns: ["roadmap_item_id"]
            isOneToOne: false
            referencedRelation: "roadmap_items"
            referencedColumns: ["id"]
          },
        ]
      }
      phases: {
        Row: {
          id: string
          name: string
          planned_end: string | null
          planned_start: string | null
          project_id: string
          sequence: number
          status: Database["public"]["Enums"]["item_status"]
        }
        Insert: {
          id?: string
          name: string
          planned_end?: string | null
          planned_start?: string | null
          project_id: string
          sequence: number
          status?: Database["public"]["Enums"]["item_status"]
        }
        Update: {
          id?: string
          name?: string
          planned_end?: string | null
          planned_start?: string | null
          project_id?: string
          sequence?: number
          status?: Database["public"]["Enums"]["item_status"]
        }
        Relationships: [
          {
            foreignKeyName: "phases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          description: string | null
          id: string
          key: Database["public"]["Enums"]["project_key"]
          name: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          key: Database["public"]["Enums"]["project_key"]
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          key?: Database["public"]["Enums"]["project_key"]
          name?: string
        }
        Relationships: []
      }
      raid_items: {
        Row: {
          awaiting_decision: boolean
          closed_date: string | null
          closure_criteria: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          identifier: string
          owner: string | null
          priority: Database["public"]["Enums"]["priority"]
          project_id: string
          recommended_action: string | null
          resolver: string | null
          roadmap_item_id: string | null
          status: Database["public"]["Enums"]["raid_status"]
          title: string
          type: Database["public"]["Enums"]["raid_type"]
          type_fields: Json
          updated_at: string
        }
        Insert: {
          awaiting_decision?: boolean
          closed_date?: string | null
          closure_criteria?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          identifier: string
          owner?: string | null
          priority?: Database["public"]["Enums"]["priority"]
          project_id: string
          recommended_action?: string | null
          resolver?: string | null
          roadmap_item_id?: string | null
          status?: Database["public"]["Enums"]["raid_status"]
          title: string
          type: Database["public"]["Enums"]["raid_type"]
          type_fields?: Json
          updated_at?: string
        }
        Update: {
          awaiting_decision?: boolean
          closed_date?: string | null
          closure_criteria?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          identifier?: string
          owner?: string | null
          priority?: Database["public"]["Enums"]["priority"]
          project_id?: string
          recommended_action?: string | null
          resolver?: string | null
          roadmap_item_id?: string | null
          status?: Database["public"]["Enums"]["raid_status"]
          title?: string
          type?: Database["public"]["Enums"]["raid_type"]
          type_fields?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "raid_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "raid_items_roadmap_item_id_fkey"
            columns: ["roadmap_item_id"]
            isOneToOne: false
            referencedRelation: "roadmap_items"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_dependencies: {
        Row: {
          from_item_id: string
          id: string
          kind: string
          to_item_id: string
        }
        Insert: {
          from_item_id: string
          id?: string
          kind?: string
          to_item_id: string
        }
        Update: {
          from_item_id?: string
          id?: string
          kind?: string
          to_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_dependencies_from_item_id_fkey"
            columns: ["from_item_id"]
            isOneToOne: false
            referencedRelation: "roadmap_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_dependencies_to_item_id_fkey"
            columns: ["to_item_id"]
            isOneToOne: false
            referencedRelation: "roadmap_items"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_items: {
        Row: {
          actual_date: string | null
          created_at: string
          description: string | null
          id: string
          identifier: string
          kind: Database["public"]["Enums"]["roadmap_kind"]
          owner: string | null
          parent_id: string | null
          percent_complete: number
          phase_id: string | null
          planned_date: string | null
          priority: Database["public"]["Enums"]["priority"]
          project_id: string
          status: Database["public"]["Enums"]["item_status"]
          title: string
        }
        Insert: {
          actual_date?: string | null
          created_at?: string
          description?: string | null
          id?: string
          identifier: string
          kind: Database["public"]["Enums"]["roadmap_kind"]
          owner?: string | null
          parent_id?: string | null
          percent_complete?: number
          phase_id?: string | null
          planned_date?: string | null
          priority?: Database["public"]["Enums"]["priority"]
          project_id: string
          status?: Database["public"]["Enums"]["item_status"]
          title: string
        }
        Update: {
          actual_date?: string | null
          created_at?: string
          description?: string | null
          id?: string
          identifier?: string
          kind?: Database["public"]["Enums"]["roadmap_kind"]
          owner?: string | null
          parent_id?: string | null
          percent_complete?: number
          phase_id?: string | null
          planned_date?: string | null
          priority?: Database["public"]["Enums"]["priority"]
          project_id?: string
          status?: Database["public"]["Enums"]["item_status"]
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "roadmap_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_items_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      item_status:
        | "not_started"
        | "on_track"
        | "at_risk"
        | "blocked"
        | "awaiting_decision"
        | "complete"
      priority: "low" | "medium" | "high" | "critical"
      project_key: "sdd_core" | "centcom" | "agent_workflow"
      raid_status:
        | "open"
        | "triaged"
        | "assigned"
        | "in_progress"
        | "pending_acceptance"
        | "closed"
        | "deferred"
        | "accepted_risk"
        | "invalidated"
        | "reopened"
      raid_type: "risk" | "assumption" | "issue" | "dependency"
      roadmap_kind: "goal" | "work_package" | "task"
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
    Enums: {
      item_status: [
        "not_started",
        "on_track",
        "at_risk",
        "blocked",
        "awaiting_decision",
        "complete",
      ],
      priority: ["low", "medium", "high", "critical"],
      project_key: ["sdd_core", "centcom", "agent_workflow"],
      raid_status: [
        "open",
        "triaged",
        "assigned",
        "in_progress",
        "pending_acceptance",
        "closed",
        "deferred",
        "accepted_risk",
        "invalidated",
        "reopened",
      ],
      raid_type: ["risk", "assumption", "issue", "dependency"],
      roadmap_kind: ["goal", "work_package", "task"],
    },
  },
} as const

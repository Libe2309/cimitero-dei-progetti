export interface Repository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  fork: boolean;
  language: string | null;
  created_at: string;
  pushed_at: string;
  topics: string[];
}

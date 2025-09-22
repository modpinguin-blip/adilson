-- Tabela para dados editáveis da página "Sobre"
CREATE TABLE IF NOT EXISTS about_page_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  therapist_name VARCHAR(255),
  therapist_title VARCHAR(255),
  therapist_photo TEXT,
  bio_content TEXT,
  years_experience INTEGER DEFAULT 0,
  clients_served INTEGER DEFAULT 0,
  specialties_count INTEGER DEFAULT 0,
  satisfaction_rate INTEGER DEFAULT 0,
  approach_title_1 VARCHAR(255),
  approach_content_1 TEXT,
  approach_title_2 VARCHAR(255),
  approach_content_2 TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS
ALTER TABLE about_page_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to read about_page_data" ON about_page_data
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated users to manage about_page_data" ON about_page_data
  FOR ALL USING (auth.role() = 'authenticated');

-- Trigger para updated_at
CREATE TRIGGER update_about_page_data_updated_at BEFORE UPDATE ON about_page_data
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

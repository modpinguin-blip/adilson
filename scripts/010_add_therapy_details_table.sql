-- Criar tabela para detalhes expandidos das terapias
CREATE TABLE IF NOT EXISTS therapy_details (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  therapy_id UUID REFERENCES therapies(id) ON DELETE CASCADE,
  detailed_content TEXT,
  youtube_video_url TEXT,
  external_link_url TEXT,
  external_link_text TEXT DEFAULT 'Saiba Mais',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS
ALTER TABLE therapy_details ENABLE ROW LEVEL SECURITY;

-- Política para leitura pública
CREATE POLICY "Therapy details are viewable by everyone" ON therapy_details
  FOR SELECT USING (true);

-- Política para admin
CREATE POLICY "Therapy details are editable by authenticated users" ON therapy_details
  FOR ALL USING (auth.role() = 'authenticated');

-- Trigger para updated_at
CREATE OR REPLACE FUNCTION update_therapy_details_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_therapy_details_updated_at
  BEFORE UPDATE ON therapy_details
  FOR EACH ROW
  EXECUTE PROCEDURE update_therapy_details_updated_at();

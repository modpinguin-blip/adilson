-- Inserir configurações padrão do site
INSERT INTO site_settings (setting_key, setting_value, setting_type, description) VALUES
('contact_email', 'contato@terapiasereiki.com', 'text', 'Email de contato do rodapé'),
('contact_phone', '(11) 99999-9999', 'text', 'Telefone de contato do rodapé'),
('contact_address', 'São Paulo, SP', 'text', 'Endereço de contato do rodapé'),
('site_primary_color', '#16a34a', 'color', 'Cor primária do site'),
('site_secondary_color', '#f0fdf4', 'color', 'Cor secundária do site'),
('site_background_image', '', 'image', 'Imagem de fundo do site'),
('site_logo_text', 'Terapias & Reiki', 'text', 'Texto do logo'),
('footer_description', 'Promovendo bem-estar e equilíbrio através de terapias naturais e energia curativa do Reiki.', 'text', 'Descrição no rodapé')
ON CONFLICT (setting_key) DO NOTHING;

-- Inserir dados padrão da página "Sobre"
INSERT INTO about_page_data (
  therapist_name, 
  therapist_title, 
  bio_content,
  years_experience,
  clients_served,
  specialties_count,
  satisfaction_rate,
  approach_title_1,
  approach_content_1,
  approach_title_2,
  approach_content_2
) VALUES (
  'Terapeuta Holística',
  'Especialista em Reiki e Terapias Naturais',
  'Sou uma terapeuta dedicada ao bem-estar e crescimento pessoal, com mais de 10 anos de experiência em terapias alternativas. Minha jornada começou com a busca pelo meu próprio equilíbrio e hoje tenho o privilégio de ajudar outras pessoas a encontrarem o seu caminho para a harmonia interior.',
  10,
  500,
  4,
  98,
  'Cuidado Personalizado',
  'Cada sessão é adaptada às suas necessidades específicas, respeitando seu ritmo e processo individual de cura.',
  'Visão Holística',
  'Trabalho considerando o ser humano em sua totalidade: corpo, mente, emoções e espírito em harmonia.'
);

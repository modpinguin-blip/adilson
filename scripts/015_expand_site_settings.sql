-- Adicionar novas configurações para o site
INSERT INTO site_settings (setting_key, setting_value, setting_type, description) VALUES
-- Informações de contato expandidas
('contact_whatsapp', '', 'text', 'Número do WhatsApp para contato'),
('contact_facebook', '', 'text', 'Link do Facebook'),
('contact_instagram', '', 'text', 'Link do Instagram'),
('business_hours', 'Segunda a Sexta: 9h às 18h\nSábado: 9h às 14h', 'textarea', 'Horário de atendimento'),
('first_consultation_info', 'Na primeira consulta, conversaremos sobre suas necessidades e objetivos para definir o melhor plano terapêutico para você.\n\nDuração: 90 minutos', 'textarea', 'Informações sobre primeira consulta'),

-- Logo e branding
('site_logo_url', '', 'text', 'URL do logo do site'),
('site_favicon_url', '', 'text', 'URL do favicon do site'),
('site_title', 'Terapias & Reiki', 'text', 'Título do site'),
('site_description', 'Encontre seu equilíbrio interior através de terapias naturais e Reiki', 'textarea', 'Descrição do site')

ON CONFLICT (setting_key) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
description = EXCLUDED.description;

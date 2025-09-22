-- Inserir o usuário administrador principal na tabela admin_users
INSERT INTO admin_users (email, is_active, is_super_admin, created_at)
VALUES ('cpinguin@live.com', true, true, NOW())
ON CONFLICT (email) DO UPDATE SET
  is_active = true,
  is_super_admin = true,
  updated_at = NOW();

-- Nota: O usuário também precisa ser criado no Supabase Auth
-- Isso pode ser feito através do painel do Supabase ou via API
-- Email: cpinguin@live.com
-- Senha: 58915587Ab@

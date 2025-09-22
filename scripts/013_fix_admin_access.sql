-- Garantir que a tabela admin_users existe e tem o usuário correto
INSERT INTO admin_users (email, is_super_admin, created_at) 
VALUES ('cpinguin@live.com', true, NOW())
ON CONFLICT (email) DO UPDATE SET is_super_admin = true;

-- Verificar se o usuário existe na tabela auth.users do Supabase
-- Se não existir, você precisará criar via interface do Supabase ou usar a página de setup

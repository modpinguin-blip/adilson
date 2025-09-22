-- Adicionar coluna slug à tabela therapies
ALTER TABLE public.therapies ADD COLUMN IF NOT EXISTS slug TEXT;

-- Criar índice único para slug
CREATE UNIQUE INDEX IF NOT EXISTS therapies_slug_idx ON public.therapies(slug);

-- Gerar slugs para terapias existentes baseados no título
UPDATE public.therapies 
SET slug = LOWER(
  REGEXP_REPLACE(
    REGEXP_REPLACE(
      REGEXP_REPLACE(title, '[áàâãä]', 'a', 'g'),
      '[éèêë]', 'e', 'g'
    ),
    '[^a-z0-9\s]', '', 'g'
  )
)
WHERE slug IS NULL;

-- Substituir espaços por hífens nos slugs
UPDATE public.therapies 
SET slug = REGEXP_REPLACE(slug, '\s+', '-', 'g')
WHERE slug IS NOT NULL;

-- Garantir que não há slugs duplicados adicionando números se necessário
WITH numbered_slugs AS (
  SELECT 
    id,
    slug,
    ROW_NUMBER() OVER (PARTITION BY slug ORDER BY created_at) as rn
  FROM public.therapies
  WHERE slug IS NOT NULL
)
UPDATE public.therapies 
SET slug = CASE 
  WHEN numbered_slugs.rn = 1 THEN numbered_slugs.slug
  ELSE numbered_slugs.slug || '-' || numbered_slugs.rn
END
FROM numbered_slugs
WHERE public.therapies.id = numbered_slugs.id;

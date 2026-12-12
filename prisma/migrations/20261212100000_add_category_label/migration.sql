-- AlterTable : colonne ajoutée nullable, remplie par slug, puis NOT NULL
ALTER TABLE "Category" ADD COLUMN "label" TEXT;

UPDATE "Category" SET "label" = CASE "slug"
  WHEN 'snacks' THEN 'Snacks protéinés'
  WHEN 'meals' THEN 'Bowls équilibrés'
  WHEN 'shots' THEN 'Shot énergisant'
  ELSE "name"
END;

ALTER TABLE "Category" ALTER COLUMN "label" SET NOT NULL;

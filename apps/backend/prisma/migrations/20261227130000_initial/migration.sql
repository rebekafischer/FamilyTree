CREATE TYPE "PartnershipType" AS ENUM ('MARRIAGE', 'PARTNERSHIP');

CREATE TYPE "ParentChildRelationshipType" AS ENUM (
    'BIOLOGICAL',
    'ADOPTIVE',
    'STEP',
    'FOSTER',
    'OTHER'
);

CREATE TABLE "Person" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "birthDate" DATE,
    "deathDate" DATE,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Person_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Partnership" (
    "id" TEXT NOT NULL,
    "partnerAId" TEXT NOT NULL,
    "partnerBId" TEXT NOT NULL,
    "type" "PartnershipType" NOT NULL,
    "startDate" DATE,
    "endDate" DATE,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Partnership_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ParentChildRelationship" (
    "id" TEXT NOT NULL,
    "parentId" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "type" "ParentChildRelationshipType" NOT NULL DEFAULT 'BIOLOGICAL',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ParentChildRelationship_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Partnership_partnerAId_idx" ON "Partnership"("partnerAId");
CREATE INDEX "Partnership_partnerBId_idx" ON "Partnership"("partnerBId");
CREATE UNIQUE INDEX "ParentChildRelationship_parentId_childId_key" ON "ParentChildRelationship"("parentId", "childId");
CREATE INDEX "ParentChildRelationship_childId_idx" ON "ParentChildRelationship"("childId");

ALTER TABLE "Partnership"
    ADD CONSTRAINT "Partnership_partnerAId_fkey"
    FOREIGN KEY ("partnerAId") REFERENCES "Person"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Partnership"
    ADD CONSTRAINT "Partnership_partnerBId_fkey"
    FOREIGN KEY ("partnerBId") REFERENCES "Person"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ParentChildRelationship"
    ADD CONSTRAINT "ParentChildRelationship_parentId_fkey"
    FOREIGN KEY ("parentId") REFERENCES "Person"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ParentChildRelationship"
    ADD CONSTRAINT "ParentChildRelationship_childId_fkey"
    FOREIGN KEY ("childId") REFERENCES "Person"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

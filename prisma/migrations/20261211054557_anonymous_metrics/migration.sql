-- CreateTable
CREATE TABLE "Metric" (
    "id" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Metric_pkey" PRIMARY KEY ("id")
);

/*
  Warnings:

  - You are about to drop the column `url` on the `Photo` table. All the data in the column will be lost.
  - Added the required column `cloudId` to the `Photo` table without a default value. This is not possible if the table is not empty.
  - Made the column `secureUrl` on table `Photo` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Photo" DROP COLUMN "url",
ADD COLUMN     "cloudId" TEXT NOT NULL,
ALTER COLUMN "secureUrl" SET NOT NULL;

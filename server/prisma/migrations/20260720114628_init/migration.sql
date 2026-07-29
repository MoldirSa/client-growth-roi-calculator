-- CreateTable
CREATE TABLE "AuditEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "actorName" TEXT NOT NULL,
    "occurredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Period" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "label" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ProductPassport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "productOwnerName" TEXT NOT NULL,
    "stage" TEXT NOT NULL DEFAULT 'IDEA',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ProductStageTransition" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "fromStage" TEXT NOT NULL,
    "toStage" TEXT NOT NULL,
    "approverName" TEXT NOT NULL,
    "evidenceNote" TEXT,
    "occurredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProductStageTransition_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "OwnerInvestment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "expertOrVendorName" TEXT NOT NULL,
    "expenseCategory" TEXT NOT NULL,
    "requestedAmount" REAL NOT NULL,
    "preApprovalStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "approvedLimit" REAL,
    "lifecycleStage" TEXT NOT NULL DEFAULT 'DRAFT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "OwnerInvestment_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ReimbursementRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'SUBMITTED',
    "actualAmount" REAL,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "decidedAt" DATETIME,
    "reimbursedAt" DATETIME,
    CONSTRAINT "ReimbursementRequest_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProductCost" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "description" TEXT,
    "incurredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProductCost_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "ProductCost_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "Period" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProductRevenue" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "amount" REAL NOT NULL,
    "customerName" TEXT,
    "contractReference" TEXT,
    "currency" TEXT NOT NULL DEFAULT 'KZT',
    "recognizedDate" DATETIME,
    "revenueType" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProductRevenue_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "ProductRevenue_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "Period" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RevenueSharePlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "productId" TEXT NOT NULL,
    "baseType" TEXT NOT NULL,
    "sharePercent" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    CONSTRAINT "RevenueSharePlan_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ROIMultiplierTable" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "revenueSharePlanId" TEXT NOT NULL,
    "minROI" REAL NOT NULL,
    "maxROI" REAL,
    "multiplier" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    CONSTRAINT "ROIMultiplierTable_revenueSharePlanId_fkey" FOREIGN KEY ("revenueSharePlanId") REFERENCES "RevenueSharePlan" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RevenueShareAccrual" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "revenueSharePlanId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "eligibleBase" REAL NOT NULL,
    "sharePercent" REAL NOT NULL,
    "multiplier" REAL NOT NULL,
    "accruedAmount" REAL NOT NULL,
    "calculationTrace" TEXT NOT NULL,
    "accruedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RevenueShareAccrual_revenueSharePlanId_fkey" FOREIGN KEY ("revenueSharePlanId") REFERENCES "RevenueSharePlan" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RevenueShareAccrual_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProductPassport" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RevenueShareAccrual_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "Period" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "InvestmentBusinessCase" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "problemStatement" TEXT NOT NULL,
    "businessHypothesis" TEXT NOT NULL,
    "expectedOutcome" TEXT NOT NULL,
    "valueProposition" TEXT NOT NULL,
    "expectedRevenue" REAL NOT NULL,
    "expectedOperationalCost" REAL NOT NULL,
    "expectedInvestmentCost" REAL NOT NULL,
    "expectedGrossProfit" REAL NOT NULL,
    "expectedROI" REAL NOT NULL,
    "expectedPaybackMonths" REAL NOT NULL,
    "decisionRationale" TEXT NOT NULL,
    "assumptions" TEXT NOT NULL,
    "dependencies" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "InvestmentBusinessCase_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "InvestmentSuccessCriterion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "metricType" TEXT NOT NULL,
    "targetValue" REAL NOT NULL,
    "unit" TEXT NOT NULL,
    "deadline" DATETIME NOT NULL,
    "actualValue" REAL,
    CONSTRAINT "InvestmentSuccessCriterion_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "InvestmentRiskAssessment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "technicalRisk" TEXT NOT NULL,
    "marketRisk" TEXT NOT NULL,
    "financialRisk" TEXT NOT NULL,
    "operationalRisk" TEXT NOT NULL,
    "legalRisk" TEXT NOT NULL,
    "scoringModel" TEXT NOT NULL DEFAULT 'ENUM_MAX',
    "overallRisk" TEXT NOT NULL,
    "assessedBy" TEXT NOT NULL,
    "assessedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "InvestmentRiskAssessment_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RiskWeightConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "category" TEXT NOT NULL,
    "weight" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME
);

-- CreateTable
CREATE TABLE "InvestmentStageTransition" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "fromStage" TEXT NOT NULL,
    "toStage" TEXT NOT NULL,
    "approverName" TEXT NOT NULL,
    "evidenceNote" TEXT,
    "occurredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "InvestmentStageTransition_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CommitteeReview" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "reviewerName" TEXT NOT NULL,
    "reviewerRole" TEXT NOT NULL,
    "decision" TEXT NOT NULL,
    "score" REAL NOT NULL,
    "comments" TEXT,
    "conditions" TEXT,
    "reviewDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CommitteeReview_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CommitteeDecision" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "investmentId" TEXT NOT NULL,
    "finalDecision" TEXT NOT NULL,
    "aggregatedScore" REAL NOT NULL,
    "decisionMethod" TEXT NOT NULL DEFAULT 'MAJORITY',
    "calculationTrace" TEXT NOT NULL,
    "decidedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CommitteeDecision_investmentId_fkey" FOREIGN KEY ("investmentId") REFERENCES "OwnerInvestment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Customer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "SurveyCampaign" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "periodLabel" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "expectedRespondentCount" INTEGER NOT NULL,
    "participationStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "approvedOverride" BOOLEAN NOT NULL DEFAULT false,
    "createdBy" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closedAt" DATETIME
);

-- CreateTable
CREATE TABLE "CustomerFeedback" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerId" TEXT NOT NULL,
    "respondentId" TEXT NOT NULL,
    "respondentRole" TEXT NOT NULL,
    "surveyCampaignId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT NOT NULL,
    "deletedAt" DATETIME,
    "correctionOfId" TEXT,
    CONSTRAINT "CustomerFeedback_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CustomerFeedback_surveyCampaignId_fkey" FOREIGN KEY ("surveyCampaignId") REFERENCES "SurveyCampaign" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CustomerFeedback_correctionOfId_fkey" FOREIGN KEY ("correctionOfId") REFERENCES "CustomerFeedback" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CustomerWeight" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "customerId" TEXT NOT NULL,
    "weight" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdBy" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CustomerWeight_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "AuditEvent_entityType_entityId_idx" ON "AuditEvent"("entityType", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "Period_label_type_key" ON "Period"("label", "type");

-- CreateIndex
CREATE INDEX "ProductStageTransition_productId_idx" ON "ProductStageTransition"("productId");

-- CreateIndex
CREATE INDEX "OwnerInvestment_productId_idx" ON "OwnerInvestment"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "ReimbursementRequest_investmentId_key" ON "ReimbursementRequest"("investmentId");

-- CreateIndex
CREATE INDEX "ProductCost_productId_periodId_idx" ON "ProductCost"("productId", "periodId");

-- CreateIndex
CREATE INDEX "ProductRevenue_productId_periodId_idx" ON "ProductRevenue"("productId", "periodId");

-- CreateIndex
CREATE INDEX "ROIMultiplierTable_revenueSharePlanId_idx" ON "ROIMultiplierTable"("revenueSharePlanId");

-- CreateIndex
CREATE INDEX "RevenueShareAccrual_productId_periodId_idx" ON "RevenueShareAccrual"("productId", "periodId");

-- CreateIndex
CREATE UNIQUE INDEX "InvestmentBusinessCase_investmentId_key" ON "InvestmentBusinessCase"("investmentId");

-- CreateIndex
CREATE INDEX "InvestmentSuccessCriterion_investmentId_idx" ON "InvestmentSuccessCriterion"("investmentId");

-- CreateIndex
CREATE UNIQUE INDEX "InvestmentRiskAssessment_investmentId_key" ON "InvestmentRiskAssessment"("investmentId");

-- CreateIndex
CREATE INDEX "InvestmentStageTransition_investmentId_idx" ON "InvestmentStageTransition"("investmentId");

-- CreateIndex
CREATE INDEX "CommitteeReview_investmentId_idx" ON "CommitteeReview"("investmentId");

-- CreateIndex
CREATE UNIQUE INDEX "CommitteeDecision_investmentId_key" ON "CommitteeDecision"("investmentId");

-- CreateIndex
CREATE INDEX "CustomerFeedback_customerId_surveyCampaignId_idx" ON "CustomerFeedback"("customerId", "surveyCampaignId");

-- CreateIndex
CREATE INDEX "CustomerFeedback_surveyCampaignId_idx" ON "CustomerFeedback"("surveyCampaignId");

-- CreateIndex
CREATE INDEX "CustomerWeight_customerId_idx" ON "CustomerWeight"("customerId");

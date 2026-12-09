import React from 'react';
import { Circle, Document, Image, Page, Path, Svg, Text, View } from '@react-pdf/renderer';
import type { QuotationData } from '../../types/quotation';
import { calculateBudget, formatCurrencyAmount } from '../../utils/currency';
import { ensurePdfFontsRegistered, pdfStyles } from './pdfStyles';

const PdfGoldDots: React.FC = () => (
  <Svg width={36} height={6} viewBox="0 0 36 6">
    <Circle cx={3} cy={3} r={2.2} fill="#C9A23F" />
    <Circle cx={13} cy={3} r={2.2} fill="#C9A23F" />
    <Circle cx={23} cy={3} r={2.2} fill="#C9A23F" />
    <Circle cx={33} cy={3} r={2.2} fill="#C9A23F" />
  </Svg>
);

const PdfChevronIcon: React.FC = () => (
  <Svg width={10} height={10} viewBox="0 0 14 14">
    <Path d="M1 1.5L13 7L1 12.5L4.2 7L1 1.5Z" fill="#0c0a09" />
  </Svg>
);

interface QuotationPdfDocumentProps {
  data: QuotationData;
  assetBaseUrl?: string;
}

export const QuotationPdfDocument: React.FC<QuotationPdfDocumentProps> = ({
  data,
  assetBaseUrl = '',
}) => {
  ensurePdfFontsRegistered(assetBaseUrl);

  const { company, client, meta, coverLetter, overview, projectAreas, budget, terms } = data;
  const activeAreas = projectAreas.filter((area) => area.enabled);
  const calc = calculateBudget(budget);

  const renderPageBackgroundAndFooter = () => (
    <>
      {company.showWatermark ? (
        <Image
          src={`${assetBaseUrl}/brand/rualux-letterhead-bg.jpg`}
          style={pdfStyles.letterheadBg}
          fixed
        />
      ) : (
        <Image
          src={`${assetBaseUrl}/brand/rualux-logo-light.jpg`}
          style={pdfStyles.headerLogoOnly}
          fixed
        />
      )}
      <View style={pdfStyles.fixedFooterWrap} fixed>
        <View style={pdfStyles.footerInfoRow}>
          <PdfGoldDots />
          <Text style={pdfStyles.footerContactText}>
            {company.headerPhones} | Email : {company.email}
          </Text>
        </View>
        <Text
          style={pdfStyles.pageNumberText}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
        />
      </View>
    </>
  );

  return (
    <Document
      title={`${meta.quotationNumber} - ${client.name}`}
      author={company.legalName}
      subject={meta.documentTitle}
    >
      {/* PAGE 1: COVER PAGE */}
      <Page size="A4" style={pdfStyles.coverPage}>
        <View style={pdfStyles.coverTopBar}>
          <Text>{company.headerPhones}</Text>
          <PdfGoldDots />
          <Text>email : {company.email}</Text>
        </View>

        <View style={pdfStyles.coverLogoWrap}>
          <Image src={`${assetBaseUrl}/brand/rualux-logo-light.jpg`} style={pdfStyles.coverLogo} />
        </View>

        <Text style={pdfStyles.coverTitle}>{meta.documentTitle}</Text>
        <View style={pdfStyles.coverDivider} />

        <View style={pdfStyles.preparedBlock}>
          <Text style={pdfStyles.preparedLabel}>Prepared To</Text>
          <Text style={pdfStyles.preparedName}>{client.name}</Text>
          {client.relationLine.trim() !== '' && (
            <Text style={pdfStyles.preparedLine}>{client.relationLine}</Text>
          )}
          {client.addressLines
            .filter((line) => line.trim() !== '')
            .map((line, i) => (
              <Text key={i} style={pdfStyles.preparedLine}>
                {line}
              </Text>
            ))}
          {client.phone.trim() !== '' && (
            <Text style={pdfStyles.preparedPhone}>{client.phone}</Text>
          )}
        </View>

        <View style={pdfStyles.preparedBlock}>
          <Text style={pdfStyles.preparedLabel}>Prepared By</Text>
          <Text style={pdfStyles.preparedName}>{company.brandName}</Text>
          {company.addressLines
            .filter((line) => line.trim() !== '')
            .map((line, i) => (
              <Text key={i} style={pdfStyles.preparedLine}>
                {line}
              </Text>
            ))}
          <Text style={pdfStyles.preparedLine}>{company.bodyPhones}</Text>
        </View>

        <View style={pdfStyles.coverMetaRow}>
          <Text>Date : {meta.quotationDate}</Text>
          <Text>Qt No: {meta.quotationNumber}</Text>
        </View>

        <View style={pdfStyles.coverSpacer} />

        <View style={pdfStyles.coverBottomBar}>
          <PdfGoldDots />
          <Text style={pdfStyles.coverTagline}>{company.footerTagline}</Text>
        </View>

        <Text
          style={pdfStyles.coverPageNumberText}
          render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`}
        />
      </Page>

      {/* PAGE 2: COVER LETTER */}
      <Page size="A4" style={pdfStyles.contentPage}>
        {renderPageBackgroundAndFooter()}

        <Text style={pdfStyles.coverLetterTitle}>{coverLetter.heading}</Text>
        <Text style={pdfStyles.paragraph}>{coverLetter.attentionLine}</Text>
        <Text style={[pdfStyles.paragraph, { marginBottom: 20 }]}>{coverLetter.salutation}</Text>

        <Text style={pdfStyles.subjectLine}>
          Sub: <Text style={pdfStyles.boldText}>{coverLetter.subject}</Text>
        </Text>

        {coverLetter.paragraphs
          .filter((p) => p.trim() !== '')
          .map((paragraph, idx) => (
            <Text key={idx} style={pdfStyles.paragraph}>
              {paragraph}
            </Text>
          ))}

        <View style={{ marginTop: 18 }}>
          <Text style={pdfStyles.paragraph}>{coverLetter.closingLine}</Text>
          <Text style={pdfStyles.paragraph}>{coverLetter.forCompanyLine}</Text>
          <Text style={[pdfStyles.paragraph, { marginTop: 10 }]}>{coverLetter.signatoryTitle}</Text>
        </View>
      </Page>

      {/* PAGE 3: DESCRIPTION, SCOPE OF WORK & EXECUTION */}
      <Page size="A4" style={[pdfStyles.contentPage, { paddingTop: 150, paddingBottom: 80 }]} wrap>
        {renderPageBackgroundAndFooter()}

        <Text style={[pdfStyles.sectionTitle, { marginTop: 4, marginBottom: 6 }]}>
          {overview.descriptionHeading}
        </Text>
        <Text style={[pdfStyles.paragraph, { lineHeight: 1.45, marginBottom: 10 }]}>
          {overview.descriptionText}
        </Text>

        <Text style={[pdfStyles.subSectionTitle, { marginTop: 8, marginBottom: 6 }]}>
          {overview.scopeHeading}
        </Text>
        <Text style={[pdfStyles.paragraph, { lineHeight: 1.45, marginBottom: 8 }]}>
          {overview.scopeIntro}
        </Text>
        <View style={[pdfStyles.bulletList, { marginBottom: 8 }]}>
          {overview.scopePoints.map((pt) => (
            <View key={pt.id} style={[pdfStyles.bulletRow, { marginBottom: 3 }]} wrap={false}>
              <Text style={pdfStyles.bulletDot}>•</Text>
              <Text style={[pdfStyles.bulletText, { lineHeight: 1.38 }]}>
                {pt.lead.trim() !== '' && <Text style={pdfStyles.boldText}>{pt.lead} </Text>}
                {pt.body}
              </Text>
            </View>
          ))}
        </View>

        <Text style={[pdfStyles.subSectionTitle, { marginTop: 8, marginBottom: 6 }]}>
          {overview.executionHeading}
        </Text>
        <Text style={[pdfStyles.paragraph, { lineHeight: 1.45, marginBottom: 8 }]}>
          {overview.executionIntro}
        </Text>
        <View style={[pdfStyles.bulletList, { marginBottom: 8 }]}>
          {overview.executionPoints.map((pt) => (
            <View key={pt.id} style={[pdfStyles.bulletRow, { marginBottom: 3 }]} wrap={false}>
              <Text style={pdfStyles.bulletDot}>•</Text>
              <Text style={[pdfStyles.bulletText, { lineHeight: 1.38 }]}>
                {pt.lead.trim() !== '' && <Text style={pdfStyles.boldText}>{pt.lead} </Text>}
                {pt.body}
              </Text>
            </View>
          ))}
        </View>

        {overview.scheduleNote.trim() !== '' && (
          <Text style={[pdfStyles.paragraph, { marginTop: 6, marginBottom: 0 }]}>
            {overview.scheduleNote}
          </Text>
        )}
      </Page>

      {/* PAGES 4+: PROJECT IN DETAIL */}
      {activeAreas.length > 0 && (
        <Page size="A4" style={pdfStyles.contentPage} wrap>
          {renderPageBackgroundAndFooter()}

          <Text style={[pdfStyles.sectionTitle, { marginBottom: 14 }]}>
            {data.projectDetailHeading}
          </Text>

          {activeAreas.map((area) => {
            const validPoints = area.points.filter((p) => p.trim() !== '');
            const firstPoint = validPoints[0];
            const restPoints = validPoints.slice(1);

            return (
              <View key={area.id} style={pdfStyles.areaBlock}>
                {/* Keep heading + first bullet together so headings never orphan */}
                <View wrap={false}>
                  <View style={pdfStyles.areaHeadingRow}>
                    <PdfChevronIcon />
                    <Text style={pdfStyles.areaTitle}>{area.title}</Text>
                  </View>
                  {firstPoint && (
                    <View style={[pdfStyles.bulletList, { marginBottom: 0 }]}>
                      <View style={pdfStyles.bulletRow}>
                        <Text style={pdfStyles.bulletDot}>•</Text>
                        <Text style={pdfStyles.bulletText}>{firstPoint}</Text>
                      </View>
                    </View>
                  )}
                </View>

                {restPoints.length > 0 && (
                  <View style={pdfStyles.bulletList}>
                    {restPoints.map((point, idx) => (
                      <View key={idx} style={pdfStyles.bulletRow} wrap={false}>
                        <Text style={pdfStyles.bulletDot}>•</Text>
                        <Text style={pdfStyles.bulletText}>{point}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </Page>
      )}

      {/* FINAL SECTION: TOTAL BUDGET, TERMS & SIGNATORIES */}
      <Page size="A4" style={pdfStyles.contentPage} wrap>
        {renderPageBackgroundAndFooter()}

        <View wrap={false}>
          <View style={pdfStyles.areaHeadingRow}>
            <PdfChevronIcon />
            <Text style={pdfStyles.areaTitle}>{budget.heading}</Text>
          </View>

          <View style={pdfStyles.budgetTable}>
            <View style={pdfStyles.budgetRow}>
              <Text style={pdfStyles.budgetCellLabel}>{budget.amountLabel}</Text>
              <Text style={pdfStyles.budgetCellValue}>
                {formatCurrencyAmount(calc.baseAmount, budget)}
              </Text>
            </View>
            {budget.gstEnabled && (
              <View style={pdfStyles.budgetRow}>
                <Text style={pdfStyles.budgetCellLabel}>{budget.gstLabel}</Text>
                <Text style={pdfStyles.budgetCellValue}>
                  {formatCurrencyAmount(calc.gstAmount, budget)}
                </Text>
              </View>
            )}
            <View style={pdfStyles.budgetRow}>
              <Text style={pdfStyles.budgetCellLabel}>{budget.totalLabel}</Text>
              <Text style={pdfStyles.budgetCellValue}>
                {formatCurrencyAmount(calc.totalAmount, budget)}
              </Text>
            </View>
            <Text style={pdfStyles.budgetWordsRow}>{calc.words}</Text>
          </View>
        </View>

        <View wrap={false}>
          <View style={pdfStyles.areaHeadingRow}>
            <PdfChevronIcon />
            <Text style={pdfStyles.areaTitle}>{terms.heading}</Text>
          </View>
          <Text style={pdfStyles.paragraph}>{terms.intro}</Text>
        </View>

        <View style={pdfStyles.bulletList}>
          {terms.clauses
            .filter((c) => c.lead.trim() !== '' || c.body.trim() !== '')
            .map((clause) => (
              <View key={clause.id} style={pdfStyles.bulletRow} wrap={false}>
                <Text style={pdfStyles.bulletDot}>•</Text>
                <Text style={pdfStyles.bulletText}>
                  {clause.lead.trim() !== '' && (
                    <Text style={pdfStyles.boldText}>{clause.lead} </Text>
                  )}
                  {clause.body}
                </Text>
              </View>
            ))}
        </View>

        <View wrap={false}>
          <View style={pdfStyles.signatoryRow}>
            <View style={pdfStyles.signatoryColLeft}>
              <Text style={pdfStyles.signatoryText}>{terms.companySignatoryTop}</Text>
              <Text style={pdfStyles.signatoryText}>{terms.companySignatoryBottom}</Text>
              <Text style={pdfStyles.datePlaceText}>
                {terms.datePlaceLabel}
                {terms.datePlaceValue ? ` ${terms.datePlaceValue}` : ''}
              </Text>
            </View>
            <View style={pdfStyles.signatoryColRight}>
              <Text style={pdfStyles.signatoryText}>{terms.clientSignatoryTop}</Text>
              <Text style={pdfStyles.signatoryText}>{terms.clientSignatoryBottom}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

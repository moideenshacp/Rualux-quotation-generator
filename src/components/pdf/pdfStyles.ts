import { Font, StyleSheet } from '@react-pdf/renderer';

let fontsRegistered = false;

export function ensurePdfFontsRegistered(assetBaseUrl = ''): void {
  if (fontsRegistered) return;
  fontsRegistered = true;

  Font.register({
    family: 'Lato',
    fonts: [
      { src: `${assetBaseUrl}/fonts/Lato-Regular.ttf`, fontWeight: 400, fontStyle: 'normal' },
      { src: `${assetBaseUrl}/fonts/Lato-Bold.ttf`, fontWeight: 700, fontStyle: 'normal' },
      { src: `${assetBaseUrl}/fonts/Lato-Italic.ttf`, fontWeight: 400, fontStyle: 'italic' },
    ],
  });

  // Prevent awkward mid-word hyphenation in specs and client names
  Font.registerHyphenationCallback((word) => [word]);
}

export const A4_WIDTH_PT = 595.28;
export const A4_HEIGHT_PT = 841.89;

export const pdfStyles = StyleSheet.create({
  coverPage: {
    fontFamily: 'Lato',
    fontSize: 10.5,
    color: '#1c1917',
    backgroundColor: '#ffffff',
    paddingTop: 52,
    paddingBottom: 72,
    paddingHorizontal: 62,
    flexDirection: 'column',
  },
  coverTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 42,
    fontSize: 9.5,
    color: '#57534e',
  },
  coverLogoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  coverLogo: {
    width: 280,
    height: 112,
    objectFit: 'contain',
  },
  coverTitle: {
    fontSize: 12.5,
    letterSpacing: 0.4,
    color: '#44403c',
    marginBottom: 8,
  },
  coverDivider: {
    height: 2,
    backgroundColor: '#1c1917',
    marginBottom: 40,
  },
  preparedBlock: {
    marginBottom: 28,
  },
  preparedLabel: {
    fontSize: 10.5,
    color: '#44403c',
    marginBottom: 6,
  },
  preparedName: {
    fontSize: 11,
    fontWeight: 700,
    color: '#0c0a09',
    marginBottom: 6,
  },
  preparedLine: {
    fontSize: 10.5,
    lineHeight: 1.45,
    color: '#1c1917',
  },
  preparedPhone: {
    fontSize: 10.5,
    marginTop: 6,
    color: '#1c1917',
  },
  coverMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    fontSize: 10.5,
    color: '#57534e',
  },
  coverSpacer: {
    flexGrow: 1,
  },
  coverBottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
  },
  coverTagline: {
    fontSize: 8.5,
    color: '#78716c',
  },
  contentPage: {
    fontFamily: 'Lato',
    fontSize: 10.5,
    color: '#1c1917',
    backgroundColor: '#ffffff',
    paddingTop: 158,
    paddingBottom: 88,
    paddingHorizontal: 62,
  },
  letterheadBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: A4_WIDTH_PT,
    height: A4_HEIGHT_PT,
  },
  headerLogoOnly: {
    position: 'absolute',
    top: 38,
    left: 56,
    width: 145,
    height: 58,
    objectFit: 'contain',
  },
  fixedFooterWrap: {
    position: 'absolute',
    bottom: 28,
    left: 62,
    right: 62,
  },
  footerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  footerContactText: {
    fontSize: 8.5,
    color: '#78716c',
  },
  pageNumberText: {
    textAlign: 'center',
    fontSize: 9.5,
    color: '#292524',
  },
  coverPageNumberText: {
    position: 'absolute',
    bottom: 28,
    left: 62,
    right: 62,
    textAlign: 'center',
    fontSize: 9.5,
    color: '#292524',
  },
  coverLetterTitle: {
    fontSize: 13.5,
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: 28,
    color: '#0c0a09',
  },
  paragraph: {
    fontSize: 10.5,
    lineHeight: 1.55,
    marginBottom: 14,
    color: '#1c1917',
  },
  subjectLine: {
    fontSize: 10.5,
    marginTop: 6,
    marginBottom: 16,
    color: '#0c0a09',
  },
  boldText: {
    fontWeight: 700,
  },
  sectionTitle: {
    fontSize: 12.5,
    fontWeight: 700,
    marginTop: 10,
    marginBottom: 8,
    color: '#0c0a09',
  },
  subSectionTitle: {
    fontSize: 11.5,
    fontWeight: 700,
    marginTop: 14,
    marginBottom: 8,
    color: '#0c0a09',
  },
  bulletList: {
    marginLeft: 14,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  bulletDot: {
    width: 14,
    fontSize: 10.5,
    lineHeight: 1.45,
    color: '#1c1917',
  },
  bulletText: {
    flex: 1,
    fontSize: 10.3,
    lineHeight: 1.45,
    color: '#1c1917',
  },
  areaBlock: {
    marginBottom: 14,
  },
  areaHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  areaTitle: {
    fontSize: 10.8,
    fontWeight: 700,
    color: '#0c0a09',
    marginLeft: 8,
  },
  budgetTable: {
    borderWidth: 1,
    borderColor: '#44403c',
    marginTop: 8,
    marginBottom: 22,
  },
  budgetRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#44403c',
  },
  budgetCellLabel: {
    width: '32%',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRightWidth: 1,
    borderRightColor: '#44403c',
    fontSize: 11,
    fontWeight: 700,
    color: '#0c0a09',
  },
  budgetCellValue: {
    width: '68%',
    paddingVertical: 9,
    paddingHorizontal: 10,
    fontSize: 11,
    fontWeight: 700,
    color: '#0c0a09',
  },
  budgetWordsRow: {
    paddingVertical: 9,
    paddingHorizontal: 10,
    fontSize: 10,
    fontWeight: 700,
    color: '#0c0a09',
  },
  signatoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 44,
  },
  signatoryColLeft: {
    alignItems: 'flex-start',
  },
  signatoryColRight: {
    alignItems: 'flex-end',
  },
  signatoryText: {
    fontSize: 10,
    lineHeight: 1.4,
    color: '#57534e',
  },
  datePlaceText: {
    marginTop: 18,
    fontSize: 10,
    fontWeight: 700,
    color: '#1c1917',
  },
});

import { COVERAGE_LOCATIONS, IDENTIFIERS, SERVICES } from './coverageLocations.js'
import { DEFAULT_CONTACT_FORM_FIELDS } from './contactFormFields.js'
import { textBlocks } from './portableText.js'

const AREAS = COVERAGE_LOCATIONS.map((location) => location.name)

export function getDefaultSiteSettings() {
  return {
    title: 'J Wiltshire Tree Care',
    footerBackgroundColor: 'canopy',
    footerTextColor: 'cream',
    seoTitle: 'Tree Surgeon Fairburn | J Wiltshire Tree Care',
    seoDescription: 'Qualified, insured tree surgeons and arborists based in Fairburn, North Yorkshire. Hedge cutting, tree pruning, tree felling, and garden clearance across Leeds, Harrogate, Wetherby, Tadcaster, and Sherburn in Elmet.',
    facebookShareImage: null,
    favicon: null,
    footerLegal: textBlocks('© J Wiltshire Tree Care Ltd. Company number 12587072. Registered in England and Wales. Registered office: 1 Meadow View, Fairburn, Knottingley, WF11 9JB.', 'legal'),
    mainMenu: {
      title: 'Main',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { _key: 'gallery', itemType: 'link', text: 'Gallery', link: { type: 'url', url: '/#gallery' } },
        { _key: 'coverage', itemType: 'link', text: 'Areas', link: { type: 'url', url: '/#coverage' } },
        { _key: 'contact', itemType: 'link', text: 'Get a quote', isButton: true, link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    footerMenu: {
      title: 'Footer',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { _key: 'gallery', itemType: 'link', text: 'Gallery', link: { type: 'url', url: '/#gallery' } },
        { _key: 'coverage', itemType: 'link', text: 'Coverage', link: { type: 'url', url: '/#coverage' } },
        { _key: 'call', itemType: 'link', text: '07534 984735', link: { type: 'url', url: 'tel:07534984735' } },
        { _key: 'email', itemType: 'link', text: 'Email us', link: { type: 'url', url: 'mailto:J-wiltshire@hotmail.co.uk' } },
        { _key: 'contact', itemType: 'link', text: 'Contact form', link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    business: {
      name: 'J Wiltshire Tree Care',
      legalName: 'J Wiltshire Tree Care Ltd',
      description: 'NPTC qualified tree surgeons and arborists with up to £5 million public liability insurance. Hedge cutting, tree pruning, tree felling and garden clearance from Fairburn across North Leeds, Sherburn in Elmet, Wetherby and Harrogate.',
      telephone: '07534984735',
      email: 'J-wiltshire@hotmail.co.uk',
      address: {
        streetAddress: '1 Meadow View',
        addressLocality: 'Fairburn',
        addressRegion: 'North Yorkshire',
        postalCode: 'WF11 9JB',
        addressCountry: 'GB',
      },
      geo: {
        latitude: 53.7448,
        longitude: -1.281,
      },
      areasServed: AREAS,
      services: SERVICES.map((service) => service.title),
      sameAs: [],
      companyNumber: '12587072',
    },
    googleAnalyticsId: '',
    googleTagManagerId: '',
    metaPixelId: '',
    hotjarSiteId: '',
    whatsapp: {
      enabled: true,
      url: '',
      phoneNumber: '447534984735',
      message: 'Hello, I would like a tree surgery quote.',
    },
  }
}

export function getDefaultHomePage() {
  return {
    _id: 'home',
    title: 'J Wiltshire Tree Care',
    slug: { current: 'home' },
    pageColor: 'paper',
    pageTextColor: 'canopy',
    seoTitle: 'Tree Surgeon Fairburn, Leeds & Harrogate | J Wiltshire Tree Care',
    seoDescription: 'Local tree surgeon and arborist in Fairburn WF11. Tree pruning, tree removal, hedge cutting, and garden clearance across North Leeds, Harrogate, Knaresborough, Wetherby, Tadcaster, and Sherburn in Elmet.',
    sections: [
      {
        _id: 'hero',
        sectionType: 'hero',
        anchorId: 'top',
        heroEyebrow: 'Tree surgeons · Fairburn, North Yorkshire',
        heroTitle: textBlocks('Qualified tree surgery for gardens across Leeds, Harrogate, and North Yorkshire.', 'hero-title'),
        heroDescription: textBlocks('NPTC qualified and insured for up to £5 million. Based in Fairburn, we handle hedge cutting, tree pruning, tree felling, planting and garden clearance — carefully, and in the spaces other crews struggle with.', 'hero-desc'),
        heroIdentifiers: IDENTIFIERS,
        heroLinks: [
          { _key: 'call', type: 'url', url: 'tel:07534984735', linkTitle: 'Call 07534 984735' },
          { _key: 'quote', type: 'url', url: '#contact-form', linkTitle: 'Request a quote' },
        ],
      },
      {
        _id: 'services',
        sectionType: 'services',
        anchorId: 'services',
        borderTop: true,
        servicesTitle: textBlocks('Tree surgery and hedge work, done properly.', 'services-title'),
        servicesIntro: textBlocks('From a single prune in Headingley to hedge removal in Sherburn in Elmet, every job is treated like it is in our own garden. We chip, reuse and recycle green waste wherever we can, and can help with TPO and conservation area paperwork.', 'services-intro'),
        servicesItems: SERVICES.map((service, index) => ({
          _key: `service-${index}`,
          ...service,
        })),
      },
      {
        _id: 'about',
        sectionType: 'textAndImage',
        anchorId: 'about',
        textAndImageTitle: textBlocks('A local tree surgeon with years behind the work.', 'about-title'),
        textAndImageDescription: textBlocks('Working around North Leeds, Sherburn in Elmet, Wetherby and Harrogate, J Wiltshire Tree Care has built a strong reputation over years of careful, reliable service.\n\nWe value your gardens and landscapes, and help make the most of the natural beauty trees bring. That might mean removing damaged or diseased trees to clear space for a new project, or pruning important trees so they sit comfortably in their surroundings. We keep trees, shrubs and hedges looking right for the setting they are in.\n\nYou get a wealth of experience, a commitment to quality and safe working, and a friendly personal service. We are NPTC qualified and carry public liability insurance up to £5 million. Every job needs a keen eye and its own plan — give us a call and we can talk through what you need.', 'about-desc'),
      },
      {
        _id: 'gallery',
        sectionType: 'gallery',
        anchorId: 'gallery',
        borderTop: true,
        galleryTitle: textBlocks('Recent tree surgery work.', 'gallery-title'),
        galleryIntro: textBlocks('A selection of hedge cutting, pruning and felling jobs around Fairburn, Leeds, Harrogate and Wetherby. Upload your own photos in Sanity to replace these placeholders.', 'gallery-intro'),
        galleryColumns: '3',
        galleryItems: [
          { _key: 'g1', caption: 'Crown reduction, Headingley' },
          { _key: 'g2', caption: 'Hedge cutting, Boston Spa' },
          { _key: 'g3', caption: 'Sectional felling, Harrogate' },
          { _key: 'g4', caption: 'Tree pruning, Wetherby' },
          { _key: 'g5', caption: 'Garden clearance, Sherburn in Elmet' },
          { _key: 'g6', caption: 'Deadwooding, Roundhay' },
        ],
      },
      {
        _id: 'coverage',
        sectionType: 'coverageMap',
        anchorId: 'coverage',
        borderTop: true,
        coverageTitle: textBlocks('The ground we cover.', 'coverage-title'),
        coverageIntro: textBlocks('Based in Fairburn, we cover a tight ring of towns and Leeds suburbs — from Horsforth and Headingley out to Sherburn in Elmet, and north through Harrogate, Knaresborough and Boroughbridge.', 'coverage-intro'),
        coverageLocations: COVERAGE_LOCATIONS,
        coverageOutlinePadding: 0.12,
      },
      {
        _id: 'contact',
        sectionType: 'contactForm',
        anchorId: 'contact-form',
        contactFormTitle: textBlocks('Tell us about the tree.', 'contact-title'),
        contactFormSubtitle: 'Share a few details and we will come back to you. Prefer a chat? Call or email using the details below.',
        contactFormBackgroundColor: 'cream',
        contactFormTextColor: 'canopy',
        contactFormFields: DEFAULT_CONTACT_FORM_FIELDS,
        contactFormShowRequiredFieldsNote: true,
      },
      {
        _id: 'cta',
        sectionType: 'cta',
        ctaTitle: textBlocks('Need a tree surgeon near Fairburn?', 'cta-title'),
        ctaDescription: textBlocks('NPTC qualified, insured for up to £5 million, and happy to talk through the job before any work starts.', 'cta-desc'),
        ctaBackgroundColor: 'canopy',
        ctaTextColor: 'cream',
        ctaImagePosition: 'left',
        ctaLinks: [
          { _key: 'call', type: 'url', url: 'tel:07534984735', linkTitle: 'Call 07534 984735' },
          { _key: 'quote', type: 'url', url: '#contact-form', linkTitle: 'Send a message' },
        ],
      },
    ],
  }
}

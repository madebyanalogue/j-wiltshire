import { COVERAGE_LOCATIONS, OTHER_SERVICES_TEXT, SERVICE_HUB_GEO, SERVICES } from './coverageLocations.js'
import { DEFAULT_CONTACT_FORM_FIELDS } from './contactFormFields.js'
import { DEFAULT_OFFICE_HOURS } from './officeHours.js'
import { textBlocks } from './portableText.js'

const AREAS = COVERAGE_LOCATIONS.map((location) => location.name)
const BUSINESS_PHONE = '07534984735'
const BUSINESS_PHONE_DISPLAY = '07534 984735'

export const EMERGENCY_NAV_ITEM = {
  _key: 'emergency',
  itemType: 'link',
  text: 'Emergency',
  link: { type: 'url', url: '/#emergency' },
}

export function getDefaultEmergencySection() {
  return {
    _id: 'emergency',
    sectionType: 'emergency',
    anchorId: 'emergency',
    borderTop: true,
    emergencyTitle: textBlocks('Emergency Tree Work & Fallen Tree Clearance', 'emergency-title'),
    emergencyIntro: 'When the unexpected happens, we’re here to help.',
    emergencyBody: 'From storm-damaged trees to fallen branches and dangerous or unstable trees, we provide professional tree clearance to help make your property safe again.',
    emergencyItems: [
      { _key: 'e1', text: 'Fallen tree removal' },
      { _key: 'e2', text: 'Storm damage clearance' },
      { _key: 'e3', text: 'Dangerous and unstable trees' },
      { _key: 'e4', text: 'Broken and hanging branches' },
      { _key: 'e5', text: 'Blocked driveways and access routes' },
    ],
    emergencyClosing: 'Need urgent assistance? Get in touch to discuss your situation and our availability.',
    emergencyCtaLabel: 'Call for Emergency Assistance',
    emergencyImage: {
      alt: 'Tree surgeon working aloft during emergency tree clearance',
      src: '/images/gallery/04-sectional-aloft.jpg',
    },
  }
}

/** Insert emergency as its own homepage section after Services (not nested in it). */
export function ensureEmergencySection(sections = []) {
  const list = Array.isArray(sections) ? [...sections] : []
  if (list.some((section) => section?.sectionType === 'emergency' || section?.anchorId === 'emergency')) {
    return list
  }

  const emergency = getDefaultEmergencySection()
  const servicesIndex = list.findIndex((section) => (
    section?.sectionType === 'servicesList'
    || section?.anchorId === 'services'
  ))

  if (servicesIndex !== -1) {
    list.splice(servicesIndex + 1, 0, emergency)
    return list
  }

  const insertBefore = list.findIndex((section) => (
    section?.sectionType === 'hoursOfOperation'
    || section?.sectionType === 'contactForm'
    || section?.anchorId === 'hours'
    || section?.anchorId === 'contact-form'
  ))

  if (insertBefore === -1) {
    list.push(emergency)
  } else {
    list.splice(insertBefore, 0, emergency)
  }

  return list
}

/** Ensure Emergency appears in menu items when Sanity menu omits it. */
export function ensureEmergencyNavItem(items = []) {
  const list = Array.isArray(items) ? [...items] : []
  if (list.some((item) => {
    const url = item?.link?.url || ''
    const text = String(item?.text || '').toLowerCase()
    return url.includes('#emergency') || text === 'emergency'
  })) {
    return list
  }

  const insertAfter = list.findIndex((item) => {
    const url = item?.link?.url || ''
    const text = String(item?.text || '').toLowerCase()
    return url.includes('#services') || text === 'services'
  })

  if (insertAfter === -1) {
    list.unshift(EMERGENCY_NAV_ITEM)
  } else {
    list.splice(insertAfter + 1, 0, EMERGENCY_NAV_ITEM)
  }

  return list
}

export function getDefaultSiteSettings() {
  return {
    title: 'J Wiltshire Tree Care',
    seoTitle: 'Tree Surgeon Fairburn | J Wiltshire Tree Care',
    seoDescription: 'Qualified, insured tree surgeons and arborists based in Fairburn, North Yorkshire. Hedge cutting, tree pruning, tree felling, and garden clearance across Leeds, Harrogate, Wetherby, Tadcaster, and Sherburn in Elmet.',
    facebookShareImage: null,
    defaultShareImagePath: '/images/gallery/01-van-chipper.jpg',
    favicon: null,
    footerLegal: textBlocks('© J Wiltshire Tree Care Ltd. Company number 12587072. Registered in England and Wales. Based in Fairburn, North Yorkshire.', 'legal'),
    mainMenu: {
      title: 'Main',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { ...EMERGENCY_NAV_ITEM },
        { _key: 'gallery', itemType: 'link', text: 'Gallery', link: { type: 'url', url: '/#gallery' } },
        { _key: 'areas', itemType: 'link', text: 'Areas', link: { type: 'url', url: '/#areas' } },
        { _key: 'contact', itemType: 'link', text: 'Get a quote', isButton: true, link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    footerMenu: {
      title: 'Footer',
      items: [
        { _key: 'services', itemType: 'link', text: 'Services', link: { type: 'url', url: '/#services' } },
        { ...EMERGENCY_NAV_ITEM },
        { _key: 'gallery', itemType: 'link', text: 'Gallery', link: { type: 'url', url: '/#gallery' } },
        { _key: 'areas', itemType: 'link', text: 'Areas', link: { type: 'url', url: '/#areas' } },
        { _key: 'call', itemType: 'link', text: BUSINESS_PHONE_DISPLAY, link: { type: 'url', url: `tel:${BUSINESS_PHONE}` } },
        { _key: 'email', itemType: 'link', text: 'Email us', link: { type: 'url', url: 'mailto:J-wiltshire@hotmail.co.uk' } },
        { _key: 'contact', itemType: 'link', text: 'Contact form', link: { type: 'url', url: '/#contact-form' } },
      ],
    },
    business: {
      name: 'J Wiltshire Tree Care',
      legalName: 'J Wiltshire Tree Care Ltd',
      description: 'NPTC qualified tree surgeons and arborists with up to £5 million public liability insurance. Hedge cutting, tree pruning, tree felling and garden clearance from Fairburn across North Leeds, Sherburn in Elmet, Wetherby and Harrogate.',
      telephone: BUSINESS_PHONE,
      email: 'J-wiltshire@hotmail.co.uk',
      address: {
        addressLocality: 'Fairburn',
        addressRegion: 'North Yorkshire',
        addressCountry: 'GB',
      },
      geo: { ...SERVICE_HUB_GEO },
      areasServed: AREAS,
      services: SERVICES.map((service) => service.title),
      sameAs: [
        'https://www.google.com/maps/place/J+Wiltshire+Tree+Care+Ltd/@53.742958,-1.2846819,17z/data=!4m6!3m5!1s0x4879599b471d3f2b:0xf01e58438936cd89!8m2!3d53.742958!4d-1.2846819!16s%2Fg%2F11lgdwz_kt',
      ],
      companyNumber: '12587072',
    },
    officeHours: DEFAULT_OFFICE_HOURS,
    redirects: [
      { from: '/home', to: '/', enabled: true },
      { from: '/home/', to: '/', enabled: true },
    ],
    googleAnalyticsId: '',
    googleTagManagerId: 'GTM-M2TWXZLR',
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
    seoTitle: 'Tree Surgeon Fairburn, Leeds & Harrogate | J Wiltshire Tree Care',
    seoDescription: 'Local tree surgeon and arborist in Fairburn, North Yorkshire. Tree pruning, tree removal, hedge cutting, and garden clearance across North Leeds, Harrogate, Knaresborough, Wetherby, Tadcaster, and Sherburn in Elmet.',
    sections: [
      {
        _id: 'hero',
        sectionType: 'hero',
        anchorId: 'top',
        heroTitle: textBlocks('Qualified tree surgery for gardens across Leeds, Harrogate, and North Yorkshire.', 'hero-title'),
        heroDescription: textBlocks('NPTC qualified and insured for up to £5 million. Based in Fairburn, we handle hedge cutting, tree pruning, tree felling, planting and garden clearance — carefully, and in the spaces other crews struggle with.', 'hero-desc'),
        heroLayout: 'none',
      },
      {
        _id: 'services',
        sectionType: 'services',
        anchorId: 'intro',
        borderTop: true,
        servicesTitle: textBlocks('Tree surgery and hedge work, done properly.', 'services-title'),
        servicesIntro: textBlocks('From a single prune in Headingley to hedge removal in Sherburn in Elmet, every job is treated like it is in our own garden. We chip, reuse and recycle green waste wherever we can, and can help with TPO and conservation area paperwork.', 'services-intro'),
        servicesIdentifiers: [
          { _key: 'arborist', label: 'Arborist' },
          { _key: 'nptc', label: 'NPTC Qualified' },
          { _key: 'insured', label: 'Insured to £5m' },
        ],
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
        galleryIntro: textBlocks('A selection of climbing, pruning and felling jobs around Fairburn, Leeds, Harrogate and Wetherby.', 'gallery-intro'),
        galleryColumns: '3',
        galleryItems: [
          { _key: 'g1', caption: 'Van and chipper on site', alt: 'J Wiltshire Tree Care van and wood chipper parked on a gravel driveway', src: '/images/gallery/01-van-chipper.jpg' },
          { _key: 'g2', caption: 'Tree cutting — fresh stump and chainsaw', alt: 'Husqvarna chainsaw resting on a freshly cut tree stump after tree cutting', src: '/images/gallery/02-stump-chainsaw.jpg' },
          { _key: 'g3', caption: 'Ready for climbing', alt: 'Arborist carrying climbing kit beside tall garden trees', src: '/images/gallery/03-ready-climbing.jpg' },
          { _key: 'g4', caption: 'Tree felling — sectional work aloft', alt: 'Tree surgeon in a harness holding a chainsaw high in a leafy tree during tree felling', src: '/images/gallery/04-sectional-aloft.jpg' },
          { _key: 'g5', caption: 'Crown reduction', alt: 'Arborist climbing a tall leafless tree during crown reduction', src: '/images/gallery/05-crown-reduction.jpg' },
          { _key: 'g6', caption: 'Tree felling — team climbing', alt: 'Two arborists working high in a leafless tree during sectional tree felling', src: '/images/gallery/06-team-climbing.jpg' },
          { _key: 'g7', caption: 'Tree cutting — sectioned timber', alt: 'Large cut timber rounds after tree cutting, with a STIHL chainsaw and peavey', src: '/images/gallery/07-sectioned-timber.jpg' },
          { _key: 'g8', caption: 'Tree pruning', alt: 'Arborist pruning a tall tree with a tethered chainsaw', src: '/images/gallery/08-tree-pruning.jpg' },
        ],
      },
      {
        _id: 'testimonials',
        sectionType: 'testimonial',
        anchorId: 'testimonials',
        borderTop: true,
        testimonialTitle: textBlocks('What customers say.', 'testimonials-title'),
        testimonialRating: 5,
        testimonialReviewCount: 25,
        testimonialSourceLabel: 'Google',
        testimonialSourceUrl: 'https://www.google.com/maps/place/J+Wiltshire+Tree+Care+Ltd/@53.742958,-1.2846819,17z/data=!4m6!3m5!1s0x4879599b471d3f2b:0xf01e58438936cd89!8m2!3d53.742958!4d-1.2846819!16s%2Fg%2F11lgdwz_kt',
        testimonialItems: [
          {
            _key: 't1',
            quote: 'Jim and his team did an excellent job for us. They removed two big trees that were diseased from our very steep garden in hot weather. They removed the wood and cleaned up thoroughly. A fantastic job and very good price. We highly recommend them.',
            cite: 'Dorothy Moss — Google review',
          },
          {
            _key: 't2',
            quote: 'Jim and his Team completed various different types of tree work in my garden to a high standard. Friendly, polite and reliable service. Would highly recommend!',
            cite: 'Tom Howdle — Google review',
          },
          {
            _key: 't3',
            quote: 'An absolutely fantastic service! We had an emergency and Jim and Jack came to our rescue. They felled a couple of unsafe trees and were friendly, professional and efficient. Really can’t recommend enough.',
            cite: 'Sarah Byrne — Google review',
          },
          {
            _key: 't4',
            quote: 'Jim provided us with an excellent all round service — from coming out to survey the tree to be removed to handling all the planning and liaison with the council. Removal was swift and professional.',
            cite: 'Fran Hannan — Google review',
          },
          {
            _key: 't5',
            quote: 'Experienced, professional tree surgeon. Friendly guys did a fantastic job of cutting down a large dead willow tree and a large pine tree. Cleared the mess up. Brilliant job, I would definitely recommend.',
            cite: 'Marcelle Walker — Google review',
          },
          {
            _key: 't6',
            quote: 'Removed a large hedge for us and did a top job as always. Courteous, punctual and efficient — arrived early and had the hedge removed and driveway looking clean and tidy ahead of schedule.',
            cite: 'Adam Williams — Google review',
          },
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
        _id: 'services-list',
        sectionType: 'servicesList',
        anchorId: 'services',
        borderTop: true,
        servicesListTitle: textBlocks('Services include', 'services-list-title'),
        servicesListItems: SERVICES.map((service, index) => ({
          _key: `service-${index}`,
          title: service.title,
          description: service.description,
          slug: service.slug,
        })),
        servicesListOtherServices: OTHER_SERVICES_TEXT,
      },
      getDefaultEmergencySection(),
      {
        _id: 'hours',
        sectionType: 'hoursOfOperation',
        anchorId: 'hours',
        borderTop: true,
      },
      {
        _id: 'contact',
        sectionType: 'contactForm',
        anchorId: 'contact-form',
        contactFormTitle: textBlocks('Tell us about the tree or garden and we’ll give you a quote and arrange a date to visit.', 'contact-title'),
        contactFormSubtitle: '',
        contactFormFields: DEFAULT_CONTACT_FORM_FIELDS,
        contactFormShowRequiredFieldsNote: false,
      },
      {
        _id: 'cta',
        sectionType: 'cta',
        ctaTitle: textBlocks('Need a tree surgeon near Fairburn?', 'cta-title'),
        ctaDescription: textBlocks('NPTC qualified, insured for up to £5 million, and happy to talk through the job before any work starts.', 'cta-desc'),
        ctaImagePosition: 'left',
        ctaLinks: [
          { _key: 'call', type: 'url', url: `tel:${BUSINESS_PHONE}`, linkTitle: `Call ${BUSINESS_PHONE_DISPLAY}` },
          { _key: 'quote', type: 'url', url: '#contact-form', linkTitle: 'Send a message' },
        ],
      },
    ],
  }
}

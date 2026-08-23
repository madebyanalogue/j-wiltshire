const imageProjection = `{
  _type,
  asset-> {
    _id,
    url,
    metadata {
      dimensions,
      lqip
    }
  },
  alt,
  hotspot,
  crop
}`

const portableTextProjection = `{
  _type,
  _key,
  style,
  listItem,
  level,
  children[] {
    _type,
    _key,
    text,
    marks
  },
  markDefs[] {
    _type,
    _key,
    href
  }
}`

export function pageSectionProjection() {
  return `{
    _id,
    _type,
    sectionType,
    anchorId,
    borderTop,
    heroEyebrow,
    heroTitle[] ${portableTextProjection},
    heroDescription[] ${portableTextProjection},
    heroIdentifiers,
    heroLinks[] {
      _key,
      type,
      linkTitle,
      url,
      page-> { slug { current } }
    },
    servicesTitle[] ${portableTextProjection},
    servicesIntro[] ${portableTextProjection},
    servicesItems[] {
      _key,
      title,
      description
    },
    textAndImageTitle[] ${portableTextProjection},
    textAndImageDescription[] ${portableTextProjection},
    textAndImageReverseOrder,
    textAndImageImage ${imageProjection},
    galleryTitle[] ${portableTextProjection},
    galleryIntro[] ${portableTextProjection},
    galleryColumns,
    galleryItems[] {
      _key,
      caption,
      alt,
      image ${imageProjection}
    },
    coverageTitle[] ${portableTextProjection},
    coverageIntro[] ${portableTextProjection},
    coverageOutlinePadding,
    coverageLocations[] {
      _key,
      name,
      latitude,
      longitude
    },
    testimonialItems[] {
      _key,
      quote,
      cite
    },
    ctaTitle[] ${portableTextProjection},
    ctaDescription[] ${portableTextProjection},
    ctaBackgroundColor,
    ctaTextColor,
    ctaImagePosition,
    ctaImage ${imageProjection},
    ctaLinks[] {
      _key,
      type,
      linkTitle,
      url,
      page-> { slug { current } }
    },
    contactFormTitle[] ${portableTextProjection},
    contactFormSubtitle,
    contactFormBackgroundColor,
    contactFormTextColor,
    contactFormFields[] {
      _key,
      fieldType,
      label,
      width,
      required
    },
    contactFormShowRequiredFieldsNote,
    contactFormPrivacyNotice[] ${portableTextProjection}
  }`
}

export { portableTextProjection }

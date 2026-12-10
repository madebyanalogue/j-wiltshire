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
    sectionPaddingTop,
    sectionPaddingBottom,
    heroEyebrow,
    heroLayout,
    heroTitle[] ${portableTextProjection},
    heroDescription[] ${portableTextProjection},
    heroBackgroundImage ${imageProjection},
    heroImagePosition,
    heroBackgroundColor,
    heroTextColor,
    heroIdentifiers,
    heroLinks[] {
      _key,
      type,
      linkTitle,
      url,
      page-> { slug { current } }
    },
    servicesTitle[] ${portableTextProjection},
    servicesTitleStyle,
    servicesIntro[] ${portableTextProjection},
    servicesLinks[] {
      _key,
      type,
      linkTitle,
      url,
      style,
      page-> { slug { current } }
    },
    servicesImage ${imageProjection},
    servicesImages[] {
      _key,
      alt,
      image ${imageProjection}
    },
    servicesAutoRotate,
    servicesIdentifiers[] {
      _key,
      label,
      icon ${imageProjection}
    },
    servicesItems[] {
      _key,
      title,
      description
    },
    servicesListTitle[] ${portableTextProjection},
    servicesListLayout,
    servicesListImage ${imageProjection},
    servicesListItems[] {
      _key,
      title,
      description
    },
    servicesListOtherServices,
    textAndImageTitle[] ${portableTextProjection},
    textAndImageTitleStyle,
    textAndImageDescription[] ${portableTextProjection},
    textAndImageReverseOrder,
    textAndImageImage ${imageProjection},
    galleryLayout,
    galleryTitle[] ${portableTextProjection},
    galleryIntro[] ${portableTextProjection},
    galleryLink {
      type,
      linkTitle,
      url,
      page-> { slug { current } }
    },
    galleryColumns,
    galleryItems[] {
      _key,
      caption,
      alt,
      image ${imageProjection}
    },
    coverageEyebrow,
    coverageTitle[] ${portableTextProjection},
    coverageIntro[] ${portableTextProjection},
    coverageOutlinePadding,
    coverageBackgroundImage ${imageProjection},
    coverageLocations[] {
      _key,
      name,
      latitude,
      longitude
    },
    testimonialLayout,
    testimonialTitle[] ${portableTextProjection},
    testimonialBackgroundImage ${imageProjection},
    testimonialItems[] {
      _key,
      quote,
      cite
    },
    googleReviewsText,
    hoursShowGoogleReviews,
    emergencyTitle[] ${portableTextProjection},
    emergencyIntro,
    emergencyBody,
    emergencyAside,
    emergencyItems[] {
      _key,
      text
    },
    emergencyClosing,
    emergencyCtaLabel,
    emergencyImage ${imageProjection},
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

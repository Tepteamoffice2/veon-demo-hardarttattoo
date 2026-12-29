import { c as createComponent, r as renderTemplate, a as renderScript, b as renderSlot, d as renderHead, e as addAttribute, f as createAstro, A as AstroError, E as ExpectedImage, L as LocalImageUsedWrongly, M as MissingImageDimension, U as UnsupportedImageFormat, I as IncompatibleDescriptorOptions, g as UnsupportedImageConversion, t as toStyleString, N as NoImageMetadata, F as FailedToFetchRemoteImageDimensions, h as ExpectedImageOptions, i as ExpectedNotESMImage, j as InvalidImageService, k as ImageMissingAlt, m as maybeRenderHead, s as spreadAttributes, l as ExperimentalFontsNotEnabled, n as FontFamilyNotFound, u as unescapeHTML, o as renderComponent } from './astro/server_B1xgiG5n.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */
import { joinPaths, isRemotePath } from '@astrojs/internal-helpers/path';
import { isRemoteAllowed } from '@astrojs/internal-helpers/remote';
import * as mime from 'mrmime';
import '../renderers.mjs';

const delaCyrillic = "/C:/Program%20Files/Git/veon-x/_astro/dela-gothic-one-cyrillic-400-normal.DeJhCOMq.woff2";

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$6 = createAstro();
const $$Base = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Base;
  const { lang, title, description, canonical } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["<html", '> <head><meta charset="utf-8"><script>document.documentElement.classList.add("js")</script><meta name="viewport" content="width=device-width, initial-scale=1"><title>', '</title><meta name="description"', ">", '<meta property="og:title"', '><meta property="og:description"', '><meta name="robots" content="noindex"><meta property="og:type" content="website"><meta property="og:locale" content="uk_UA"><meta name="theme-color" content="#F4F1EC"><link rel="icon" type="image/png"', '><link rel="preload"', ' as="font" type="font/woff2" crossorigin>', "", '</head> <body id="top"> <a class="skip-link" href="#main">', "</a> ", ' <main id="main">', "</main> ", " ", " </body> </html> "])), addAttribute(lang, "lang"), title, addAttribute(description, "content"), canonical && renderTemplate`<link rel="canonical"${addAttribute(canonical, "href")}>`, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(`${"/C:/Program Files/Git/veon-x/".replace(/\/$/, "")}/icon.png`, "href"), addAttribute(delaCyrillic, "href"), renderSlot($$result, $$slots["head"]), renderHead(), lang.startsWith("uk") ? "До змісту" : lang.startsWith("ru") ? "К содержанию" : "Skip to content", renderSlot($$result, $$slots["header"]), renderSlot($$result, $$slots["default"]), renderSlot($$result, $$slots["footer"]), renderScript($$result, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/layouts/Base.astro?astro&type=script&index=0&lang.ts"));
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/layouts/Base.astro", void 0);

const VALID_SUPPORTED_FORMATS = [
  "jpeg",
  "jpg",
  "png",
  "tiff",
  "webp",
  "gif",
  "svg",
  "avif"
];
const DEFAULT_OUTPUT_FORMAT = "webp";
const DEFAULT_HASH_PROPS = [
  "src",
  "width",
  "height",
  "format",
  "quality",
  "fit",
  "position"
];

const DEFAULT_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  960,
  // older horizontal phones
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  1920,
  // 1080p
  2048,
  // QXGA
  2560,
  // WQXGA
  3200,
  // QHD+
  3840,
  // 4K
  4480,
  // 4.5K
  5120,
  // 5K
  6016
  // 6K
];
const LIMITED_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  2048,
  // QXGA
  2560
  // WQXGA
];
const getWidths = ({
  width,
  layout,
  breakpoints = DEFAULT_RESOLUTIONS,
  originalWidth
}) => {
  const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
  if (layout === "full-width") {
    return breakpoints.filter(smallerThanOriginal);
  }
  if (!width) {
    return [];
  }
  const doubleWidth = width * 2;
  const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
  if (layout === "fixed") {
    return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
  }
  if (layout === "constrained") {
    return [
      // Always include the image at 1x and 2x the specified width
      width,
      doubleWidth,
      ...breakpoints
    ].filter((w) => w <= maxSize).sort((a, b) => a - b);
  }
  return [];
};
const getSizesAttribute = ({
  width,
  layout
}) => {
  if (!width || !layout) {
    return void 0;
  }
  switch (layout) {
    // If screen is wider than the max size then image width is the max size,
    // otherwise it's the width of the screen
    case "constrained":
      return `(min-width: ${width}px) ${width}px, 100vw`;
    // Image is always the same width, whatever the size of the screen
    case "fixed":
      return `${width}px`;
    // Image is always the width of the screen
    case "full-width":
      return `100vw`;
    case "none":
    default:
      return void 0;
  }
};

function isESMImportedImage(src) {
  return typeof src === "object" || typeof src === "function" && "src" in src;
}
function isRemoteImage(src) {
  return typeof src === "string";
}
async function resolveSrc(src) {
  if (typeof src === "object" && "then" in src) {
    const resource = await src;
    return resource.default ?? resource;
  }
  return src;
}

function isLocalService(service) {
  if (!service) {
    return false;
  }
  return "transform" in service;
}
function parseQuality(quality) {
  let result = parseInt(quality);
  if (Number.isNaN(result)) {
    return quality;
  }
  return result;
}
const sortNumeric = (a, b) => a - b;
const baseService = {
  validateOptions(options) {
    if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) {
      throw new AstroError({
        ...ExpectedImage,
        message: ExpectedImage.message(
          JSON.stringify(options.src),
          typeof options.src,
          JSON.stringify(options, (_, v) => v === void 0 ? null : v)
        )
      });
    }
    if (!isESMImportedImage(options.src)) {
      if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) {
        throw new AstroError({
          ...LocalImageUsedWrongly,
          message: LocalImageUsedWrongly.message(options.src)
        });
      }
      let missingDimension;
      if (!options.width && !options.height) {
        missingDimension = "both";
      } else if (!options.width && options.height) {
        missingDimension = "width";
      } else if (options.width && !options.height) {
        missingDimension = "height";
      }
      if (missingDimension) {
        throw new AstroError({
          ...MissingImageDimension,
          message: MissingImageDimension.message(missingDimension, options.src)
        });
      }
    } else {
      if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) {
        throw new AstroError({
          ...UnsupportedImageFormat,
          message: UnsupportedImageFormat.message(
            options.src.format,
            options.src.src,
            VALID_SUPPORTED_FORMATS
          )
        });
      }
      if (options.widths && options.densities) {
        throw new AstroError(IncompatibleDescriptorOptions);
      }
      if (options.src.format === "svg") {
        options.format = "svg";
      }
      if (options.src.format === "svg" && options.format !== "svg" || options.src.format !== "svg" && options.format === "svg") {
        throw new AstroError(UnsupportedImageConversion);
      }
    }
    if (!options.format) {
      options.format = DEFAULT_OUTPUT_FORMAT;
    }
    if (options.width) options.width = Math.round(options.width);
    if (options.height) options.height = Math.round(options.height);
    if (options.layout && options.width && options.height) {
      options.fit ??= "cover";
      delete options.layout;
    }
    if (options.fit === "none") {
      delete options.fit;
    }
    return options;
  },
  getHTMLAttributes(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const {
      src,
      width,
      height,
      format,
      quality,
      densities,
      widths,
      formats,
      layout,
      priority,
      fit,
      position,
      ...attributes
    } = options;
    return {
      ...attributes,
      width: targetWidth,
      height: targetHeight,
      loading: attributes.loading ?? "lazy",
      decoding: attributes.decoding ?? "async"
    };
  },
  getSrcSet(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const aspectRatio = targetWidth / targetHeight;
    const { widths, densities } = options;
    const targetFormat = options.format ?? DEFAULT_OUTPUT_FORMAT;
    let transformedWidths = (widths ?? []).sort(sortNumeric);
    let imageWidth = options.width;
    let maxWidth = Infinity;
    if (isESMImportedImage(options.src)) {
      imageWidth = options.src.width;
      maxWidth = imageWidth;
      if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
        transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
        transformedWidths.push(maxWidth);
      }
    }
    transformedWidths = Array.from(new Set(transformedWidths));
    const {
      width: transformWidth,
      height: transformHeight,
      ...transformWithoutDimensions
    } = options;
    let allWidths = [];
    if (densities) {
      const densityValues = densities.map((density) => {
        if (typeof density === "number") {
          return density;
        } else {
          return parseFloat(density);
        }
      });
      const densityWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density));
      allWidths = densityWidths.map((width, index) => ({
        width,
        descriptor: `${densityValues[index]}x`
      }));
    } else if (transformedWidths.length > 0) {
      allWidths = transformedWidths.map((width) => ({
        width,
        descriptor: `${width}w`
      }));
    }
    return allWidths.map(({ width, descriptor }) => {
      const height = Math.round(width / aspectRatio);
      const transform = { ...transformWithoutDimensions, width, height };
      return {
        transform,
        descriptor,
        attributes: {
          type: `image/${targetFormat}`
        }
      };
    });
  },
  getURL(options, imageConfig) {
    const searchParams = new URLSearchParams();
    if (isESMImportedImage(options.src)) {
      searchParams.append("href", options.src.src);
    } else if (isRemoteAllowed(options.src, imageConfig)) {
      searchParams.append("href", options.src);
    } else {
      return options.src;
    }
    const params = {
      w: "width",
      h: "height",
      q: "quality",
      f: "format",
      fit: "fit",
      position: "position"
    };
    Object.entries(params).forEach(([param, key]) => {
      options[key] && searchParams.append(param, options[key].toString());
    });
    const imageEndpoint = joinPaths("/C:/Program Files/Git/veon-x/", imageConfig.endpoint.route);
    return `${imageEndpoint}?${searchParams}`;
  },
  parseURL(url) {
    const params = url.searchParams;
    if (!params.has("href")) {
      return void 0;
    }
    const transform = {
      src: params.get("href"),
      width: params.has("w") ? parseInt(params.get("w")) : void 0,
      height: params.has("h") ? parseInt(params.get("h")) : void 0,
      format: params.get("f"),
      quality: params.get("q"),
      fit: params.get("fit"),
      position: params.get("position") ?? void 0
    };
    return transform;
  }
};
function getTargetDimensions(options) {
  let targetWidth = options.width;
  let targetHeight = options.height;
  if (isESMImportedImage(options.src)) {
    const aspectRatio = options.src.width / options.src.height;
    if (targetHeight && !targetWidth) {
      targetWidth = Math.round(targetHeight * aspectRatio);
    } else if (targetWidth && !targetHeight) {
      targetHeight = Math.round(targetWidth / aspectRatio);
    } else if (!targetWidth && !targetHeight) {
      targetWidth = options.src.width;
      targetHeight = options.src.height;
    }
  }
  return {
    targetWidth,
    targetHeight
  };
}

function isImageMetadata(src) {
  return src.fsPath && !("fsPath" in src);
}

const cssFitValues = ["fill", "contain", "cover", "scale-down"];
function addCSSVarsToStyle(vars, styles) {
  const cssVars = Object.entries(vars).filter(([_, value]) => value !== void 0 && value !== false).map(([key, value]) => `--${key}: ${value};`).join(" ");
  if (!styles) {
    return cssVars;
  }
  const style = typeof styles === "string" ? styles : toStyleString(styles);
  return `${cssVars} ${style}`;
}

const decoder = new TextDecoder();
const toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
const toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + ("0" + i.toString(16)).slice(-2), "");
const readInt16LE = (input, offset = 0) => {
  const val = input[offset] + input[offset + 1] * 2 ** 8;
  return val | (val & 2 ** 15) * 131070;
};
const readUInt16BE = (input, offset = 0) => input[offset] * 2 ** 8 + input[offset + 1];
const readUInt16LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8;
const readUInt24LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16;
const readInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + (input[offset + 3] << 24);
const readUInt32BE = (input, offset = 0) => input[offset] * 2 ** 24 + input[offset + 1] * 2 ** 16 + input[offset + 2] * 2 ** 8 + input[offset + 3];
const readUInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + input[offset + 3] * 2 ** 24;
const methods = {
  readUInt16BE,
  readUInt16LE,
  readUInt32BE,
  readUInt32LE
};
function readUInt(input, bits, offset, isBigEndian) {
  offset = offset || 0;
  const endian = isBigEndian ? "BE" : "LE";
  const methodName = "readUInt" + bits + endian;
  return methods[methodName](input, offset);
}
function readBox(buffer, offset) {
  if (buffer.length - offset < 4) return;
  const boxSize = readUInt32BE(buffer, offset);
  if (buffer.length - offset < boxSize) return;
  return {
    name: toUTF8String(buffer, 4 + offset, 8 + offset),
    offset,
    size: boxSize
  };
}
function findBox(buffer, boxName, offset) {
  while (offset < buffer.length) {
    const box = readBox(buffer, offset);
    if (!box) break;
    if (box.name === boxName) return box;
    offset += box.size;
  }
}

const BMP = {
  validate: (input) => toUTF8String(input, 0, 2) === "BM",
  calculate: (input) => ({
    height: Math.abs(readInt32LE(input, 22)),
    width: readUInt32LE(input, 18)
  })
};

const TYPE_ICON = 1;
const SIZE_HEADER$1 = 2 + 2 + 2;
const SIZE_IMAGE_ENTRY = 1 + 1 + 1 + 1 + 2 + 2 + 4 + 4;
function getSizeFromOffset(input, offset) {
  const value = input[offset];
  return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
  const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
  return {
    height: getSizeFromOffset(input, offset + 1),
    width: getSizeFromOffset(input, offset)
  };
}
const ICO = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_ICON;
  },
  calculate(input) {
    const nbImages = readUInt16LE(input, 4);
    const imageSize = getImageSize$1(input, 0);
    if (nbImages === 1) return imageSize;
    const imgs = [imageSize];
    for (let imageIndex = 1; imageIndex < nbImages; imageIndex += 1) {
      imgs.push(getImageSize$1(input, imageIndex));
    }
    return {
      height: imageSize.height,
      images: imgs,
      width: imageSize.width
    };
  }
};

const TYPE_CURSOR = 2;
const CUR = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_CURSOR;
  },
  calculate: (input) => ICO.calculate(input)
};

const DDS = {
  validate: (input) => readUInt32LE(input, 0) === 542327876,
  calculate: (input) => ({
    height: readUInt32LE(input, 12),
    width: readUInt32LE(input, 16)
  })
};

const gifRegexp = /^GIF8[79]a/;
const GIF = {
  validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
  calculate: (input) => ({
    height: readUInt16LE(input, 8),
    width: readUInt16LE(input, 6)
  })
};

const brandMap = {
  avif: "avif",
  avis: "avif",
  // avif-sequence
  mif1: "heif",
  msf1: "heif",
  // heif-sequence
  heic: "heic",
  heix: "heic",
  hevc: "heic",
  // heic-sequence
  hevx: "heic"
  // heic-sequence
};
function detectBrands(buffer, start, end) {
  let brandsDetected = {};
  for (let i = start; i <= end; i += 4) {
    const brand = toUTF8String(buffer, i, i + 4);
    if (brand in brandMap) {
      brandsDetected[brand] = 1;
    }
  }
  if ("avif" in brandsDetected || "avis" in brandsDetected) {
    return "avif";
  } else if ("heic" in brandsDetected || "heix" in brandsDetected || "hevc" in brandsDetected || "hevx" in brandsDetected) {
    return "heic";
  } else if ("mif1" in brandsDetected || "msf1" in brandsDetected) {
    return "heif";
  }
}
const HEIF = {
  validate(buffer) {
    const ftype = toUTF8String(buffer, 4, 8);
    const brand = toUTF8String(buffer, 8, 12);
    return "ftyp" === ftype && brand in brandMap;
  },
  calculate(buffer) {
    const metaBox = findBox(buffer, "meta", 0);
    const iprpBox = metaBox && findBox(buffer, "iprp", metaBox.offset + 12);
    const ipcoBox = iprpBox && findBox(buffer, "ipco", iprpBox.offset + 8);
    const ispeBox = ipcoBox && findBox(buffer, "ispe", ipcoBox.offset + 8);
    if (ispeBox) {
      return {
        height: readUInt32BE(buffer, ispeBox.offset + 16),
        width: readUInt32BE(buffer, ispeBox.offset + 12),
        type: detectBrands(buffer, 8, metaBox.offset)
      };
    }
    throw new TypeError("Invalid HEIF, no size found");
  }
};

const SIZE_HEADER = 4 + 4;
const FILE_LENGTH_OFFSET = 4;
const ENTRY_LENGTH_OFFSET = 4;
const ICON_TYPE_SIZE = {
  ICON: 32,
  "ICN#": 32,
  // m => 16 x 16
  "icm#": 16,
  icm4: 16,
  icm8: 16,
  // s => 16 x 16
  "ics#": 16,
  ics4: 16,
  ics8: 16,
  is32: 16,
  s8mk: 16,
  icp4: 16,
  // l => 32 x 32
  icl4: 32,
  icl8: 32,
  il32: 32,
  l8mk: 32,
  icp5: 32,
  ic11: 32,
  // h => 48 x 48
  ich4: 48,
  ich8: 48,
  ih32: 48,
  h8mk: 48,
  // . => 64 x 64
  icp6: 64,
  ic12: 32,
  // t => 128 x 128
  it32: 128,
  t8mk: 128,
  ic07: 128,
  // . => 256 x 256
  ic08: 256,
  ic13: 256,
  // . => 512 x 512
  ic09: 512,
  ic14: 512,
  // . => 1024 x 1024
  ic10: 1024
};
function readImageHeader(input, imageOffset) {
  const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
  return [
    toUTF8String(input, imageOffset, imageLengthOffset),
    readUInt32BE(input, imageLengthOffset)
  ];
}
function getImageSize(type) {
  const size = ICON_TYPE_SIZE[type];
  return { width: size, height: size, type };
}
const ICNS = {
  validate: (input) => toUTF8String(input, 0, 4) === "icns",
  calculate(input) {
    const inputLength = input.length;
    const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
    let imageOffset = SIZE_HEADER;
    let imageHeader = readImageHeader(input, imageOffset);
    let imageSize = getImageSize(imageHeader[0]);
    imageOffset += imageHeader[1];
    if (imageOffset === fileLength) return imageSize;
    const result = {
      height: imageSize.height,
      images: [imageSize],
      width: imageSize.width
    };
    while (imageOffset < fileLength && imageOffset < inputLength) {
      imageHeader = readImageHeader(input, imageOffset);
      imageSize = getImageSize(imageHeader[0]);
      imageOffset += imageHeader[1];
      result.images.push(imageSize);
    }
    return result;
  }
};

const J2C = {
  // TODO: this doesn't seem right. SIZ marker doesn't have to be right after the SOC
  validate: (input) => toHexString(input, 0, 4) === "ff4fff51",
  calculate: (input) => ({
    height: readUInt32BE(input, 12),
    width: readUInt32BE(input, 8)
  })
};

const JP2 = {
  validate(input) {
    if (readUInt32BE(input, 4) !== 1783636e3 || readUInt32BE(input, 0) < 1) return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    return readUInt32BE(input, ftypBox.offset + 4) === 1718909296;
  },
  calculate(input) {
    const jp2hBox = findBox(input, "jp2h", 0);
    const ihdrBox = jp2hBox && findBox(input, "ihdr", jp2hBox.offset + 8);
    if (ihdrBox) {
      return {
        height: readUInt32BE(input, ihdrBox.offset + 8),
        width: readUInt32BE(input, ihdrBox.offset + 12)
      };
    }
    throw new TypeError("Unsupported JPEG 2000 format");
  }
};

const EXIF_MARKER = "45786966";
const APP1_DATA_SIZE_BYTES = 2;
const EXIF_HEADER_BYTES = 6;
const TIFF_BYTE_ALIGN_BYTES = 2;
const BIG_ENDIAN_BYTE_ALIGN = "4d4d";
const LITTLE_ENDIAN_BYTE_ALIGN = "4949";
const IDF_ENTRY_BYTES = 12;
const NUM_DIRECTORY_ENTRIES_BYTES = 2;
function isEXIF(input) {
  return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
  return {
    height: readUInt16BE(input, index),
    width: readUInt16BE(input, index + 2)
  };
}
function extractOrientation(exifBlock, isBigEndian) {
  const idfOffset = 8;
  const offset = EXIF_HEADER_BYTES + idfOffset;
  const idfDirectoryEntries = readUInt(exifBlock, 16, offset, isBigEndian);
  for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
    const start = offset + NUM_DIRECTORY_ENTRIES_BYTES + directoryEntryNumber * IDF_ENTRY_BYTES;
    const end = start + IDF_ENTRY_BYTES;
    if (start > exifBlock.length) {
      return;
    }
    const block = exifBlock.slice(start, end);
    const tagNumber = readUInt(block, 16, 0, isBigEndian);
    if (tagNumber === 274) {
      const dataFormat = readUInt(block, 16, 2, isBigEndian);
      if (dataFormat !== 3) {
        return;
      }
      const numberOfComponents = readUInt(block, 32, 4, isBigEndian);
      if (numberOfComponents !== 1) {
        return;
      }
      return readUInt(block, 16, 8, isBigEndian);
    }
  }
}
function validateExifBlock(input, index) {
  const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
  const byteAlign = toHexString(
    exifBlock,
    EXIF_HEADER_BYTES,
    EXIF_HEADER_BYTES + TIFF_BYTE_ALIGN_BYTES
  );
  const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
  const isLittleEndian = byteAlign === LITTLE_ENDIAN_BYTE_ALIGN;
  if (isBigEndian || isLittleEndian) {
    return extractOrientation(exifBlock, isBigEndian);
  }
}
function validateInput(input, index) {
  if (index > input.length) {
    throw new TypeError("Corrupt JPG, exceeded buffer limits");
  }
}
const JPG = {
  validate: (input) => toHexString(input, 0, 2) === "ffd8",
  calculate(input) {
    input = input.slice(4);
    let orientation;
    let next;
    while (input.length) {
      const i = readUInt16BE(input, 0);
      if (input[i] !== 255) {
        input = input.slice(i);
        continue;
      }
      if (isEXIF(input)) {
        orientation = validateExifBlock(input, i);
      }
      validateInput(input, i);
      next = input[i + 1];
      if (next === 192 || next === 193 || next === 194) {
        const size = extractSize(input, i + 5);
        if (!orientation) {
          return size;
        }
        return {
          height: size.height,
          orientation,
          width: size.width
        };
      }
      input = input.slice(i + 2);
    }
    throw new TypeError("Invalid JPG, no size found");
  }
};

const KTX = {
  validate: (input) => {
    const signature = toUTF8String(input, 1, 7);
    return ["KTX 11", "KTX 20"].includes(signature);
  },
  calculate: (input) => {
    const type = input[5] === 49 ? "ktx" : "ktx2";
    const offset = type === "ktx" ? 36 : 20;
    return {
      height: readUInt32LE(input, offset + 4),
      width: readUInt32LE(input, offset),
      type
    };
  }
};

const pngSignature = "PNG\r\n\n";
const pngImageHeaderChunkName = "IHDR";
const pngFriedChunkName = "CgBI";
const PNG = {
  validate(input) {
    if (pngSignature === toUTF8String(input, 1, 8)) {
      let chunkName = toUTF8String(input, 12, 16);
      if (chunkName === pngFriedChunkName) {
        chunkName = toUTF8String(input, 28, 32);
      }
      if (chunkName !== pngImageHeaderChunkName) {
        throw new TypeError("Invalid PNG");
      }
      return true;
    }
    return false;
  },
  calculate(input) {
    if (toUTF8String(input, 12, 16) === pngFriedChunkName) {
      return {
        height: readUInt32BE(input, 36),
        width: readUInt32BE(input, 32)
      };
    }
    return {
      height: readUInt32BE(input, 20),
      width: readUInt32BE(input, 16)
    };
  }
};

const PNMTypes = {
  P1: "pbm/ascii",
  P2: "pgm/ascii",
  P3: "ppm/ascii",
  P4: "pbm",
  P5: "pgm",
  P6: "ppm",
  P7: "pam",
  PF: "pfm"
};
const handlers = {
  default: (lines) => {
    let dimensions = [];
    while (lines.length > 0) {
      const line = lines.shift();
      if (line[0] === "#") {
        continue;
      }
      dimensions = line.split(" ");
      break;
    }
    if (dimensions.length === 2) {
      return {
        height: parseInt(dimensions[1], 10),
        width: parseInt(dimensions[0], 10)
      };
    } else {
      throw new TypeError("Invalid PNM");
    }
  },
  pam: (lines) => {
    const size = {};
    while (lines.length > 0) {
      const line = lines.shift();
      if (line.length > 16 || line.charCodeAt(0) > 128) {
        continue;
      }
      const [key, value] = line.split(" ");
      if (key && value) {
        size[key.toLowerCase()] = parseInt(value, 10);
      }
      if (size.height && size.width) {
        break;
      }
    }
    if (size.height && size.width) {
      return {
        height: size.height,
        width: size.width
      };
    } else {
      throw new TypeError("Invalid PAM");
    }
  }
};
const PNM = {
  validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
  calculate(input) {
    const signature = toUTF8String(input, 0, 2);
    const type = PNMTypes[signature];
    const lines = toUTF8String(input, 3).split(/[\r\n]+/);
    const handler = handlers[type] || handlers.default;
    return handler(lines);
  }
};

const PSD = {
  validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
  calculate: (input) => ({
    height: readUInt32BE(input, 14),
    width: readUInt32BE(input, 18)
  })
};

const svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
const extractorRegExps = {
  height: /\sheight=(['"])([^%]+?)\1/,
  root: svgReg,
  viewbox: /\sviewBox=(['"])(.+?)\1/i,
  width: /\swidth=(['"])([^%]+?)\1/
};
const INCH_CM = 2.54;
const units = {
  in: 96,
  cm: 96 / INCH_CM,
  em: 16,
  ex: 8,
  m: 96 / INCH_CM * 100,
  mm: 96 / INCH_CM / 10,
  pc: 96 / 72 / 12,
  pt: 96 / 72,
  px: 1
};
const unitsReg = new RegExp(
  `^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`
);
function parseLength(len) {
  const m = unitsReg.exec(len);
  if (!m) {
    return void 0;
  }
  return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
  const bounds = viewbox.split(" ");
  return {
    height: parseLength(bounds[3]),
    width: parseLength(bounds[2])
  };
}
function parseAttributes(root) {
  const width = extractorRegExps.width.exec(root);
  const height = extractorRegExps.height.exec(root);
  const viewbox = extractorRegExps.viewbox.exec(root);
  return {
    height: height && parseLength(height[2]),
    viewbox: viewbox && parseViewbox(viewbox[2]),
    width: width && parseLength(width[2])
  };
}
function calculateByDimensions(attrs) {
  return {
    height: attrs.height,
    width: attrs.width
  };
}
function calculateByViewbox(attrs, viewbox) {
  const ratio = viewbox.width / viewbox.height;
  if (attrs.width) {
    return {
      height: Math.floor(attrs.width / ratio),
      width: attrs.width
    };
  }
  if (attrs.height) {
    return {
      height: attrs.height,
      width: Math.floor(attrs.height * ratio)
    };
  }
  return {
    height: viewbox.height,
    width: viewbox.width
  };
}
const SVG = {
  // Scan only the first kilo-byte to speed up the check on larger files
  validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
  calculate(input) {
    const root = extractorRegExps.root.exec(toUTF8String(input));
    if (root) {
      const attrs = parseAttributes(root[0]);
      if (attrs.width && attrs.height) {
        return calculateByDimensions(attrs);
      }
      if (attrs.viewbox) {
        return calculateByViewbox(attrs, attrs.viewbox);
      }
    }
    throw new TypeError("Invalid SVG");
  }
};

const TGA = {
  validate(input) {
    return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
  },
  calculate(input) {
    return {
      height: readUInt16LE(input, 14),
      width: readUInt16LE(input, 12)
    };
  }
};

function readIFD(input, isBigEndian) {
  const ifdOffset = readUInt(input, 32, 4, isBigEndian);
  return input.slice(ifdOffset + 2);
}
function readValue(input, isBigEndian) {
  const low = readUInt(input, 16, 8, isBigEndian);
  const high = readUInt(input, 16, 10, isBigEndian);
  return (high << 16) + low;
}
function nextTag(input) {
  if (input.length > 24) {
    return input.slice(12);
  }
}
function extractTags(input, isBigEndian) {
  const tags = {};
  let temp = input;
  while (temp && temp.length) {
    const code = readUInt(temp, 16, 0, isBigEndian);
    const type = readUInt(temp, 16, 2, isBigEndian);
    const length = readUInt(temp, 32, 4, isBigEndian);
    if (code === 0) {
      break;
    } else {
      if (length === 1 && (type === 3 || type === 4)) {
        tags[code] = readValue(temp, isBigEndian);
      }
      temp = nextTag(temp);
    }
  }
  return tags;
}
function determineEndianness(input) {
  const signature = toUTF8String(input, 0, 2);
  if ("II" === signature) {
    return "LE";
  } else if ("MM" === signature) {
    return "BE";
  }
}
const signatures = [
  // '492049', // currently not supported
  "49492a00",
  // Little endian
  "4d4d002a"
  // Big Endian
  // '4d4d002a', // BigTIFF > 4GB. currently not supported
];
const TIFF = {
  validate: (input) => signatures.includes(toHexString(input, 0, 4)),
  calculate(input) {
    const isBigEndian = determineEndianness(input) === "BE";
    const ifdBuffer = readIFD(input, isBigEndian);
    const tags = extractTags(ifdBuffer, isBigEndian);
    const width = tags[256];
    const height = tags[257];
    if (!width || !height) {
      throw new TypeError("Invalid Tiff. Missing tags");
    }
    return { height, width };
  }
};

function calculateExtended(input) {
  return {
    height: 1 + readUInt24LE(input, 7),
    width: 1 + readUInt24LE(input, 4)
  };
}
function calculateLossless(input) {
  return {
    height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
    width: 1 + ((input[2] & 63) << 8 | input[1])
  };
}
function calculateLossy(input) {
  return {
    height: readInt16LE(input, 8) & 16383,
    width: readInt16LE(input, 6) & 16383
  };
}
const WEBP = {
  validate(input) {
    const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
    const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
    const vp8Header = "VP8" === toUTF8String(input, 12, 15);
    return riffHeader && webpHeader && vp8Header;
  },
  calculate(input) {
    const chunkHeader = toUTF8String(input, 12, 16);
    input = input.slice(20, 30);
    if (chunkHeader === "VP8X") {
      const extendedHeader = input[0];
      const validStart = (extendedHeader & 192) === 0;
      const validEnd = (extendedHeader & 1) === 0;
      if (validStart && validEnd) {
        return calculateExtended(input);
      } else {
        throw new TypeError("Invalid WebP");
      }
    }
    if (chunkHeader === "VP8 " && input[0] !== 47) {
      return calculateLossy(input);
    }
    const signature = toHexString(input, 3, 6);
    if (chunkHeader === "VP8L" && signature !== "9d012a") {
      return calculateLossless(input);
    }
    throw new TypeError("Invalid WebP");
  }
};

const typeHandlers = /* @__PURE__ */ new Map([
  ["bmp", BMP],
  ["cur", CUR],
  ["dds", DDS],
  ["gif", GIF],
  ["heif", HEIF],
  ["icns", ICNS],
  ["ico", ICO],
  ["j2c", J2C],
  ["jp2", JP2],
  ["jpg", JPG],
  ["ktx", KTX],
  ["png", PNG],
  ["pnm", PNM],
  ["psd", PSD],
  ["svg", SVG],
  ["tga", TGA],
  ["tiff", TIFF],
  ["webp", WEBP]
]);
const types = Array.from(typeHandlers.keys());

const firstBytes = /* @__PURE__ */ new Map([
  [56, "psd"],
  [66, "bmp"],
  [68, "dds"],
  [71, "gif"],
  [73, "tiff"],
  [77, "tiff"],
  [82, "webp"],
  [105, "icns"],
  [137, "png"],
  [255, "jpg"]
]);
function detector(input) {
  const byte = input[0];
  const type = firstBytes.get(byte);
  if (type && typeHandlers.get(type).validate(input)) {
    return type;
  }
  return types.find((fileType) => typeHandlers.get(fileType).validate(input));
}

function lookup(input) {
  const type = detector(input);
  if (typeof type !== "undefined") {
    const size = typeHandlers.get(type).calculate(input);
    if (size !== void 0) {
      size.type = size.type ?? type;
      return size;
    }
  }
  throw new TypeError("unsupported file type: " + type);
}

async function imageMetadata(data, src) {
  let result;
  try {
    result = lookup(data);
  } catch {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  if (!result.height || !result.width || !result.type) {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  const { width, height, type, orientation } = result;
  const isPortrait = (orientation || 0) >= 5;
  return {
    width: isPortrait ? height : width,
    height: isPortrait ? width : height,
    format: type,
    orientation
  };
}

async function inferRemoteSize(url) {
  const response = await fetch(url);
  if (!response.body || !response.ok) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  const reader = response.body.getReader();
  let done, value;
  let accumulatedChunks = new Uint8Array();
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    if (readResult.value) {
      value = readResult.value;
      let tmp = new Uint8Array(accumulatedChunks.length + value.length);
      tmp.set(accumulatedChunks, 0);
      tmp.set(value, accumulatedChunks.length);
      accumulatedChunks = tmp;
      try {
        const dimensions = await imageMetadata(accumulatedChunks, url);
        if (dimensions) {
          await reader.cancel();
          return dimensions;
        }
      } catch {
      }
    }
  }
  throw new AstroError({
    ...NoImageMetadata,
    message: NoImageMetadata.message(url)
  });
}

async function getConfiguredImageService() {
  if (!globalThis?.astroAsset?.imageService) {
    const { default: service } = await import(
      // @ts-expect-error
      './sharp_D1URX2LL.mjs'
    ).catch((e) => {
      const error = new AstroError(InvalidImageService);
      error.cause = e;
      throw error;
    });
    if (!globalThis.astroAsset) globalThis.astroAsset = {};
    globalThis.astroAsset.imageService = service;
    return service;
  }
  return globalThis.astroAsset.imageService;
}
async function getImage$1(options, imageConfig) {
  if (!options || typeof options !== "object") {
    throw new AstroError({
      ...ExpectedImageOptions,
      message: ExpectedImageOptions.message(JSON.stringify(options))
    });
  }
  if (typeof options.src === "undefined") {
    throw new AstroError({
      ...ExpectedImage,
      message: ExpectedImage.message(
        options.src,
        "undefined",
        JSON.stringify(options)
      )
    });
  }
  if (isImageMetadata(options)) {
    throw new AstroError(ExpectedNotESMImage);
  }
  const service = await getConfiguredImageService();
  const resolvedOptions = {
    ...options,
    src: await resolveSrc(options.src)
  };
  let originalWidth;
  let originalHeight;
  if (options.inferSize && isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
    const result = await inferRemoteSize(resolvedOptions.src);
    resolvedOptions.width ??= result.width;
    resolvedOptions.height ??= result.height;
    originalWidth = result.width;
    originalHeight = result.height;
    delete resolvedOptions.inferSize;
  }
  const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
  const clonedSrc = isESMImportedImage(resolvedOptions.src) ? (
    // @ts-expect-error - clone is a private, hidden prop
    resolvedOptions.src.clone ?? resolvedOptions.src
  ) : resolvedOptions.src;
  if (isESMImportedImage(clonedSrc)) {
    originalWidth = clonedSrc.width;
    originalHeight = clonedSrc.height;
  }
  if (originalWidth && originalHeight) {
    const aspectRatio = originalWidth / originalHeight;
    if (resolvedOptions.height && !resolvedOptions.width) {
      resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
    } else if (resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
    } else if (!resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.width = originalWidth;
      resolvedOptions.height = originalHeight;
    }
  }
  resolvedOptions.src = clonedSrc;
  const layout = options.layout ?? imageConfig.layout ?? "none";
  if (resolvedOptions.priority) {
    resolvedOptions.loading ??= "eager";
    resolvedOptions.decoding ??= "sync";
    resolvedOptions.fetchpriority ??= "high";
    delete resolvedOptions.priority;
  } else {
    resolvedOptions.loading ??= "lazy";
    resolvedOptions.decoding ??= "async";
    resolvedOptions.fetchpriority ??= "auto";
  }
  if (layout !== "none") {
    resolvedOptions.widths ||= getWidths({
      width: resolvedOptions.width,
      layout,
      originalWidth,
      breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
    });
    resolvedOptions.sizes ||= getSizesAttribute({ width: resolvedOptions.width, layout });
    delete resolvedOptions.densities;
    resolvedOptions.style = addCSSVarsToStyle(
      {
        fit: cssFitValues.includes(resolvedOptions.fit ?? "") && resolvedOptions.fit,
        pos: resolvedOptions.position
      },
      resolvedOptions.style
    );
    resolvedOptions["data-astro-image"] = layout;
  }
  const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig) : resolvedOptions;
  const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig) : [];
  let imageURL = await service.getURL(validatedOptions, imageConfig);
  const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
  let srcSets = await Promise.all(
    srcSetTransforms.map(async (srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : await service.getURL(srcSet.transform, imageConfig),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    })
  );
  if (isLocalService(service) && globalThis.astroAsset.addStaticImage && !(isRemoteImage(validatedOptions.src) && imageURL === validatedOptions.src)) {
    const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
    imageURL = globalThis.astroAsset.addStaticImage(
      validatedOptions,
      propsToHash,
      originalFilePath
    );
    srcSets = srcSetTransforms.map((srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : globalThis.astroAsset.addStaticImage(srcSet.transform, propsToHash, originalFilePath),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    });
  }
  return {
    rawOptions: resolvedOptions,
    options: validatedOptions,
    src: imageURL,
    srcSet: {
      values: srcSets,
      attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
    },
    attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig) : {}
  };
}

const $$Astro$5 = createAstro();
const $$Image = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Image;
  const props = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  if (typeof props.width === "string") {
    props.width = parseInt(props.width);
  }
  if (typeof props.height === "string") {
    props.height = parseInt(props.height);
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  if (layout !== "none") {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  const image = await getImage(props);
  const additionalAttributes = {};
  if (image.srcSet.values.length > 0) {
    additionalAttributes.srcset = image.srcSet.attribute;
  }
  const { class: className, ...attributes } = { ...additionalAttributes, ...image.attributes };
  return renderTemplate`${maybeRenderHead()}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/node_modules/astro/components/Image.astro", void 0);

const $$Astro$4 = createAstro();
const $$Picture = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Picture;
  const defaultFormats = ["webp"];
  const defaultFallbackFormat = "png";
  const specialFormatsFallback = ["gif", "svg", "jpg", "jpeg"];
  const { formats = defaultFormats, pictureAttributes = {}, fallbackFormat, ...props } = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  const scopedStyleClass = props.class?.match(/\bastro-\w{8}\b/)?.[0];
  if (scopedStyleClass) {
    if (pictureAttributes.class) {
      pictureAttributes.class = `${pictureAttributes.class} ${scopedStyleClass}`;
    } else {
      pictureAttributes.class = scopedStyleClass;
    }
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  const useResponsive = layout !== "none";
  if (useResponsive) {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  for (const key in props) {
    if (key.startsWith("data-astro-cid")) {
      pictureAttributes[key] = props[key];
    }
  }
  const originalSrc = await resolveSrc(props.src);
  const optimizedImages = await Promise.all(
    formats.map(
      async (format) => await getImage({
        ...props,
        src: originalSrc,
        format,
        widths: props.widths,
        densities: props.densities
      })
    )
  );
  let resultFallbackFormat = fallbackFormat ?? defaultFallbackFormat;
  if (!fallbackFormat && isESMImportedImage(originalSrc) && specialFormatsFallback.includes(originalSrc.format)) {
    resultFallbackFormat = originalSrc.format;
  }
  const fallbackImage = await getImage({
    ...props,
    format: resultFallbackFormat,
    widths: props.widths,
    densities: props.densities
  });
  const imgAdditionalAttributes = {};
  const sourceAdditionalAttributes = {};
  if (props.sizes) {
    sourceAdditionalAttributes.sizes = props.sizes;
  }
  if (fallbackImage.srcSet.values.length > 0) {
    imgAdditionalAttributes.srcset = fallbackImage.srcSet.attribute;
  }
  const { class: className, ...attributes } = {
    ...imgAdditionalAttributes,
    ...fallbackImage.attributes
  };
  return renderTemplate`${maybeRenderHead()}<picture${spreadAttributes(pictureAttributes)}> ${Object.entries(optimizedImages).map(([_, image]) => {
    const srcsetAttribute = props.densities || !props.densities && !props.widths && !useResponsive ? `${image.src}${image.srcSet.values.length > 0 ? ", " + image.srcSet.attribute : ""}` : image.srcSet.attribute;
    return renderTemplate`<source${addAttribute(srcsetAttribute, "srcset")}${addAttribute(mime.lookup(image.options.format ?? image.src) ?? `image/${image.options.format}`, "type")}${spreadAttributes(sourceAdditionalAttributes)}>`;
  })}  <img${addAttribute(fallbackImage.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}> </picture>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/node_modules/astro/components/Picture.astro", void 0);

const fontsMod = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$3 = createAstro();
const $$Font = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Font;
  const { internalConsumableMap } = fontsMod;
  if (!internalConsumableMap) {
    throw new AstroError(ExperimentalFontsNotEnabled);
  }
  const { cssVariable, preload = false } = Astro2.props;
  const data = internalConsumableMap.get(cssVariable);
  if (!data) {
    throw new AstroError({
      ...FontFamilyNotFound,
      message: FontFamilyNotFound.message(cssVariable)
    });
  }
  return renderTemplate`${preload && data.preloadData.map(({ url, type }) => renderTemplate`<link rel="preload"${addAttribute(url, "href")} as="font"${addAttribute(`font/${type}`, "type")} crossorigin>`)}<style>${unescapeHTML(data.css)}</style>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/node_modules/astro/components/Font.astro", void 0);

const imageConfig = {"endpoint":{"route":"/_image"},"service":{"entrypoint":"astro/assets/services/sharp","config":{}},"domains":[],"remotePatterns":[],"responsiveStyles":false};
							const getImage = async (options) => await getImage$1(options, imageConfig);

const logo$1 = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/logo-ink.BeVBm54x.png","width":480,"height":214,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/brand/logo-ink.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/brand/logo-ink.png");
							return target[name];
						}
					});

const boris = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/boris.DBnD-_zD.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/boris.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/boris.jpg");
							return target[name];
						}
					});

const __vite_glob_0_0 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: boris
}, Symbol.toStringTag, { value: 'Module' }));

const dana = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/dana.BXMk7Huj.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/dana.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/dana.jpg");
							return target[name];
						}
					});

const __vite_glob_0_1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: dana
}, Symbol.toStringTag, { value: 'Module' }));

const danko = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/danko.kzmB8mdD.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/danko.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/danko.jpg");
							return target[name];
						}
					});

const __vite_glob_0_2 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: danko
}, Symbol.toStringTag, { value: 'Module' }));

const karyna = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/karyna.D0z2STPA.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/karyna.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/karyna.jpg");
							return target[name];
						}
					});

const __vite_glob_0_3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: karyna
}, Symbol.toStringTag, { value: 'Module' }));

const kobieta = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/kobieta.LS3i_xd3.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/kobieta.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/kobieta.jpg");
							return target[name];
						}
					});

const __vite_glob_0_4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: kobieta
}, Symbol.toStringTag, { value: 'Module' }));

const lilinetkor = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/lilinetkor.ydvHapIS.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/lilinetkor.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/lilinetkor.jpg");
							return target[name];
						}
					});

const __vite_glob_0_5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: lilinetkor
}, Symbol.toStringTag, { value: 'Module' }));

const marka = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/marka.ijuWT0PD.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/marka.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/marka.jpg");
							return target[name];
						}
					});

const __vite_glob_0_6 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: marka
}, Symbol.toStringTag, { value: 'Module' }));

const maxfreeman = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/maxfreeman.Bdfe7QxH.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/maxfreeman.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/maxfreeman.jpg");
							return target[name];
						}
					});

const __vite_glob_0_7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: maxfreeman
}, Symbol.toStringTag, { value: 'Module' }));

const maxi = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/maxi.DO87QEEL.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/maxi.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/maxi.jpg");
							return target[name];
						}
					});

const __vite_glob_0_8 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: maxi
}, Symbol.toStringTag, { value: 'Module' }));

const neofrost = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/neofrost.PnuntAOD.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/neofrost.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/neofrost.jpg");
							return target[name];
						}
					});

const __vite_glob_0_9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: neofrost
}, Symbol.toStringTag, { value: 'Module' }));

const nikita = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/nikita.xJuY7Ihs.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/nikita.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/nikita.jpg");
							return target[name];
						}
					});

const __vite_glob_0_10 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: nikita
}, Symbol.toStringTag, { value: 'Module' }));

const parashutich = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/parashutich.8df9Em6s.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/parashutich.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/parashutich.jpg");
							return target[name];
						}
					});

const __vite_glob_0_11 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: parashutich
}, Symbol.toStringTag, { value: 'Module' }));

const ptashka = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/ptashka.BZhixW11.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/ptashka.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/ptashka.jpg");
							return target[name];
						}
					});

const __vite_glob_0_12 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: ptashka
}, Symbol.toStringTag, { value: 'Module' }));

const rostik = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/rostik.Du41p1r4.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/rostik.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/rostik.jpg");
							return target[name];
						}
					});

const __vite_glob_0_13 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: rostik
}, Symbol.toStringTag, { value: 'Module' }));

const tusa = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/tusa.Cv2dBf22.jpg","width":1000,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/tusa.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/masters/tusa.jpg");
							return target[name];
						}
					});

const __vite_glob_0_14 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: tusa
}, Symbol.toStringTag, { value: 'Module' }));

const peony = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/marka-peony.BGDxzxJu.jpg","width":1200,"height":1500,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/marka-peony.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/marka-peony.jpg");
							return target[name];
						}
					});

const cossack = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/boris-cossack.BiYeRWnK.jpg","width":860,"height":1130,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/boris-cossack.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/boris-cossack.jpg");
							return target[name];
						}
					});

const portraits = /* #__PURE__ */ Object.assign({"./assets/masters/boris.jpg": __vite_glob_0_0,"./assets/masters/dana.jpg": __vite_glob_0_1,"./assets/masters/danko.jpg": __vite_glob_0_2,"./assets/masters/karyna.jpg": __vite_glob_0_3,"./assets/masters/kobieta.jpg": __vite_glob_0_4,"./assets/masters/lilinetkor.jpg": __vite_glob_0_5,"./assets/masters/marka.jpg": __vite_glob_0_6,"./assets/masters/maxfreeman.jpg": __vite_glob_0_7,"./assets/masters/maxi.jpg": __vite_glob_0_8,"./assets/masters/neofrost.jpg": __vite_glob_0_9,"./assets/masters/nikita.jpg": __vite_glob_0_10,"./assets/masters/parashutich.jpg": __vite_glob_0_11,"./assets/masters/ptashka.jpg": __vite_glob_0_12,"./assets/masters/rostik.jpg": __vite_glob_0_13,"./assets/masters/tusa.jpg": __vite_glob_0_14});
const face = (f) => portraits[`./assets/masters/${f}.jpg`].default;
const PHONE = "tel:+380960554044";
const PHONE_TEXT = "+380 96 055 40 44";
const INSTAGRAM = "https://www.instagram.com/hard_art_tattoo/";
const TIKTOK = "https://www.tiktok.com/@hard_art_tattoo";
const MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Шевченка, 60, Hard Art Tattoo");
const SOON = "Розділ у розробці";
const NAV = [
  ["#styles", "Стилі"],
  ["#works", "Роботи"],
  ["#coverup", "Перекриття"],
  ["#faq", "Питання"],
  ["#certificate", "Сертифікат"],
  ["#contacts", "Контакти"]
];
const m = (name, file, rest = {}) => ({ name, photo: face(file), ...rest });
const STYLES = [
  { style: "Акварель", masters: [m("Marka", "marka", {
    note: "«Працюю у техніці акварель, кольорова графіка».",
    work: { src: peony, alt: "Півонія рожевими відтінками на передпліччі, поруч паперовий ескіз тієї самої квітки", caption: "Півонія, робота Marka" }
  })] },
  { style: "Аніме", masters: [m("Lilinetkor", "lilinetkor")] },
  { style: "Блекворк", masters: [m("Nikita", "nikita")] },
  { style: "Готика", masters: [m("Neo Frost", "neofrost")] },
  { style: "Графіка", masters: [m("Dana", "dana"), m("Parashutich Anna", "parashutich"), m("Tusa", "tusa")] },
  { style: "Етномотиви", masters: [m("Kobieta", "kobieta")] },
  { style: "Кольоровий реалізм", masters: [m("Rostik", "rostik"), m("Max Freeman", "maxfreeman")] },
  { style: "Мікрореалізм", masters: [m("Karyna", "karyna"), m("Asya Ptashka", "ptashka")] },
  { style: "Неотрад", masters: [m("Danko Tattooer", "danko")] },
  { style: "Реалізм", masters: [m("Danko Tattooer", "danko")] },
  { style: "Чорна графіка", masters: [m("Maxi Tattooer", "maxi")] },
  { style: "Різні стилі", masters: [m("Boris", "boris", {
    note: "«Я тато мотанки і сучасного українського татуювання».",
    work: { src: cossack, alt: "Козак у сорочці з червоним поясом і червоним ланцюгом, кольорова робота на спині", caption: "Козак, робота Boris" }
  })] }
];
const REVIEWS = [
  { name: "Наталя Федишин", text: "Дуже атмосферна студія. Своє перше тату довірила майстру Анастасії і не прогадала) Робота виконана дуже акуратно, ніжно та безболісно. Щиро рекомендую)" },
  { name: "Yulianna", text: "Робила поновлення старого тату (лисички), яке спалили мені в салоні лазером, + додатково перекрили шрам. Мені так сподобалась робота, що я прийшла робити нове тату) Я не знала, як саме має виглядати тату, але майстер мене зрозумів з півслова…" },
  { name: "tatiana vel", text: "Робила тату у майстра Марки. Я давно стежила за сторінкою в Інстаграм. І приїхала на тату зі Стамбула. Майстриня готувала ескізи мені дистанційно, враховуючи всі мої побажання…" }
];
const FAQ = [
  { q: "Боляче робити тату?", a: "Відчуття можуть бути різними: все залежить від місця, розміру тату та твоєї чутливості. Але не хвилюйся: ми працюємо акуратно, з перервами, та при потребі можемо використати знеболення." },
  { q: "Чи безпечно робити тату?", a: "Ми гарантуємо стерильність, перевірені матеріали та безпечну техніку. Перед сеансом майстер оглядає шкіру та переконується, що все підходить для роботи." },
  { q: "Чи можна робити тату неповнолітньому?", a: "Так, можна, але якщо один з батьків прийде з тобою на сеанс. Це не формальність: ми дбаємо про твою безпеку і працюємо лише за правилами." },
  { q: "Чи можна виправити старе тату?", a: "Так, у більшості випадків старе тату можна перекрити або оновити. Рішення ми підбираємо індивідуально: десь достатньо нового ескізу, а десь варто частково видалити попереднє тату лазером. Надішли нам фото свого тату, і ми разом знайдемо найкращий варіант." },
  { q: "Скільки коштує тату?", a: "Надішли ідею, референс або просто опиши задум. Проконсультуємо, запропонуємо варіанти і зорієнтуємо у вартості." }
];

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="head" data-rec="R-003" data-astro-cid-3ef6ksr2> <div class="container head__in" data-astro-cid-3ef6ksr2> <a class="head__logo" href="#hero" data-astro-cid-3ef6ksr2>${renderComponent($$result, "Image", $$Image, { "src": logo$1, "alt": "Hard Art Tattoo, \u043D\u0430 \u043F\u043E\u0447\u0430\u0442\u043E\u043A", "width": 112, "densities": [1, 2], "loading": "eager", "data-astro-cid-3ef6ksr2": true })}</a> <nav class="head__nav" aria-label="Головна навігація" data-astro-cid-3ef6ksr2> <ul data-astro-cid-3ef6ksr2>${NAV.map(([href, t]) => renderTemplate`<li data-astro-cid-3ef6ksr2><a${addAttribute(href, "href")} data-astro-cid-3ef6ksr2>${t}</a></li>`)}</ul> </nav> <a class="head__phone"${addAttribute(PHONE, "href")} data-astro-cid-3ef6ksr2>${PHONE_TEXT}</a> <a class="btn head__cta"${addAttribute(INSTAGRAM, "href")} data-astro-cid-3ef6ksr2>Написати в Instagram</a> <a class="head__call"${addAttribute(PHONE, "href")}${addAttribute(`\u041F\u043E\u0434\u0437\u0432\u043E\u043D\u0438\u0442\u0438 ${PHONE_TEXT}`, "aria-label")} data-astro-cid-3ef6ksr2> <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter" aria-hidden="true" data-astro-cid-3ef6ksr2><path d="M4 3h5l2 5-3 2c1 3 3 5 6 6l2-3 5 2v5c-9 2-19-8-17-17z" data-astro-cid-3ef6ksr2></path></svg> </a> <details class="menu" data-astro-cid-3ef6ksr2> <summary data-astro-cid-3ef6ksr2><span class="menu__open" data-astro-cid-3ef6ksr2>Меню</span><span class="menu__close" data-astro-cid-3ef6ksr2>Закрити</span></summary> <div class="menu__panel on-violet" data-astro-cid-3ef6ksr2> <nav class="container" aria-label="Меню" data-astro-cid-3ef6ksr2> <ul data-astro-cid-3ef6ksr2>${NAV.map(([href, t]) => renderTemplate`<li data-astro-cid-3ef6ksr2><a${addAttribute(href, "href")} data-astro-cid-3ef6ksr2>${t}</a></li>`)}</ul> <p data-astro-cid-3ef6ksr2><a class="link"${addAttribute(PHONE, "href")} data-astro-cid-3ef6ksr2>${PHONE_TEXT}</a><br data-astro-cid-3ef6ksr2>Львів, вул. Шевченка, 60/17<br data-astro-cid-3ef6ksr2>Щодня з 11:00 до 19:00</p> </nav> </div> </details> </div> </header> `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Header.astro", void 0);

const $$Astro$2 = createAstro();
const $$Section = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Section;
  const { id, rec, class: cls, label } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")}${addAttribute(rec, "data-rec")}${addAttribute(cls, "class")}${addAttribute(label, "aria-label")}> ${renderSlot($$result, $$slots["default"])} </section>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Section.astro", void 0);

const wide = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/hero-wide.1_j1-sKt.jpg","width":1190,"height":530,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/hero-wide.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/hero-wide.jpg");
							return target[name];
						}
					});

const tall = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/hero-tall.C5shaYcQ.jpg","width":560,"height":720,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/hero-tall.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/hero-tall.jpg");
							return target[name];
						}
					});

const $$Hero = createComponent(async ($$result, $$props, $$slots) => {
  const set = (src, format, widths) => getImage({ src, format, widths, quality: 68 });
  const [wa, ww, ta, tw] = await Promise.all([
    set(wide, "avif", [800, 1190]),
    set(wide, "webp", [800, 1190]),
    set(tall, "avif", [400, 560]),
    set(tall, "webp", [400, 560])
  ]);
  const MQ = "(min-width: 640px)";
  const sizes = "(min-width: 960px) 67vw, 100vw";
  const layers = [{ cls: "tr__print", a: "" }, { cls: "tr__color", a: "\u0420\u0443\u043A\u0430 \u0437 \u0442\u043E\u043D\u043A\u043E\u044E \u0431\u043E\u0442\u0430\u043D\u0456\u0447\u043D\u043E\u044E \u0433\u0440\u0430\u0444\u0456\u043A\u043E\u044E: \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u044C, \u043F\u043E\u043B\u044C\u043E\u0432\u0456 \u043A\u0432\u0456\u0442\u0438 \u0442\u0430 \u0433\u0440\u0438\u0431 \u0432\u0456\u0434 \u043B\u0456\u043A\u0442\u044F \u0434\u043E \u0437\u0430\u043F\u2019\u044F\u0441\u0442\u043A\u0430" }];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "hero", "rec": "R-001,R-003,R-006,R-008", "data-astro-cid-bbe6dxrz": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-bbe6dxrz> <h1 class="title" data-astro-cid-bbe6dxrz><span data-astro-cid-bbe6dxrz>Тату у Львові</span> <span data-astro-cid-bbe6dxrz>від майстра</span> <span class="last" data-astro-cid-bbe6dxrz>твого стилю</span></h1> </div> <div class="hero__row" data-astro-cid-bbe6dxrz> <div class="hero__text" data-astro-cid-bbe6dxrz> <p data-astro-cid-bbe6dxrz>Hard Art Tattoo: 15 майстрів і 21 стиль, від акварелі до блекворку. Надішли ідею або референс, зорієнтуємо у вартості.</p> <p class="hero__rate" data-astro-cid-bbe6dxrz><strong data-astro-cid-bbe6dxrz>4,9 у Google, 492 відгуки</strong><br data-astro-cid-bbe6dxrz><span class="small muted" data-astro-cid-bbe6dxrz>станом на 29.12.2026</span></p> <div class="actions" data-hero-actions data-astro-cid-bbe6dxrz> <a class="btn"${addAttribute(INSTAGRAM, "href")} data-astro-cid-bbe6dxrz>Написати в Instagram</a> <a class="link" href="#styles" data-astro-cid-bbe6dxrz>Обрати стиль</a> </div> </div> <div class="tr hero__photo" data-astro-cid-bbe6dxrz> ${layers.map(({ cls, a }) => renderTemplate`<span${addAttribute(cls, "class")} data-astro-cid-bbe6dxrz> <picture data-astro-cid-bbe6dxrz> <source${addAttribute(MQ, "media")} type="image/avif"${addAttribute(wa.srcSet.attribute, "srcset")}${addAttribute(sizes, "sizes")} width="1190" height="530" data-astro-cid-bbe6dxrz> <source${addAttribute(MQ, "media")} type="image/webp"${addAttribute(ww.srcSet.attribute, "srcset")}${addAttribute(sizes, "sizes")} width="1190" height="530" data-astro-cid-bbe6dxrz> <source type="image/avif"${addAttribute(ta.srcSet.attribute, "srcset")} sizes="100vw" data-astro-cid-bbe6dxrz> <img${addAttribute(tw.src, "src")}${addAttribute(tw.srcSet.attribute, "srcset")} sizes="100vw" width="560" height="720"${addAttribute(a, "alt")} fetchpriority="high" data-astro-cid-bbe6dxrz> </picture> </span>`)} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Hero.astro", void 0);

const $$Astro$1 = createAstro();
const $$Photo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Photo;
  const { src, alt, sizes, ratio, print = false, reveal = false, calm = false, only, position, tone, class: cls } = Astro2.props;
  const widths = [360, 480, 800, 1200, 1600].filter((w) => w < src.width).concat(src.width <= 1600 ? [src.width] : []);
  const common = { src, widths, sizes, formats: ["avif", "webp"], quality: 62, loading: "lazy", decoding: "async" };
  const css = [ratio && `aspect-ratio:${ratio}`, tone].filter(Boolean).join(";");
  const pos = position ? `object-position:${position}` : void 0;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["tr", cls, { "tr--reveal": reveal, "tr--calm": calm }], "class:list")}${addAttribute(css || void 0, "style")}${addAttribute(reveal ? "" : void 0, "data-reveal")}> ${(print || reveal || only === "print") && renderTemplate`<span class="tr__print">${renderComponent($$result, "Picture", $$Picture, { ...common, "alt": only === "print" ? alt : "", "style": pos, "pictureAttributes": { style: "display:contents" } })}</span>`} ${only !== "print" && renderTemplate`<span class="tr__color">${renderComponent($$result, "Picture", $$Picture, { ...common, "alt": alt, "style": pos, "pictureAttributes": { style: "display:contents" } })}</span>`} </span>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Photo.astro", void 0);

const $$Astro = createAstro();
const $$FutureLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FutureLink;
  const { note, class: cls } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["future-link", cls], "class:list")} role="link" aria-disabled="true" tabindex="0"> ${renderSlot($$result, $$slots["default"])} <span class="future-link__note" aria-hidden="true">${note}</span> <span class="visually-hidden">(${note})</span> </span>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/FutureLink.astro", void 0);

const $$Styles = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "styles", "rec": "R-002,R-003,R-011", "class": "on-violet", "data-astro-cid-3lw56grf": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container wrap" data-astro-cid-3lw56grf> <h2 data-astro-cid-3lw56grf>Обери стиль. Покажемо майстра</h2> <div class="index" data-styles data-astro-cid-3lw56grf> ${STYLES.map(({ style, masters }, i) => renderTemplate`<details name="style"${addAttribute(i === 0, "open")} class="item" data-astro-cid-3lw56grf> <summary data-astro-cid-3lw56grf><span class="item__name" data-astro-cid-3lw56grf>${style}</span></summary> <div${addAttribute(["panel", `panel--${masters.length}`, { "panel--work": masters[0]?.work }], "class:list")} data-astro-cid-3lw56grf> <div class="panel__media" data-astro-cid-3lw56grf> ${masters.map((x) => renderTemplate`<article class="master" data-astro-cid-3lw56grf> ${renderComponent($$result2, "Photo", $$Photo, { "src": x.photo, "alt": `${x.name}, \u043F\u043E\u0440\u0442\u0440\u0435\u0442 \u0443 \u0441\u0442\u0443\u0434\u0456\u0457`, "class": "face pick", "position": "50% 20%", "sizes": masters.length === 1 && !x.work ? "(min-width: 960px) 32vw, 90vw" : "(min-width: 960px) 24vw, 46vw", "data-astro-cid-3lw56grf": true })} <h3 data-astro-cid-3lw56grf>${x.name}</h3> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "class": "small", "data-astro-cid-3lw56grf": true }, { "default": ($$result3) => renderTemplate`Сторінка майстра` })} </article>`)} ${masters.map((x) => x.work && renderTemplate`<figure class="master" data-astro-cid-3lw56grf> ${renderComponent($$result2, "Photo", $$Photo, { "src": x.work.src, "alt": x.work.alt, "print": true, "class": "face pick", "sizes": "(min-width: 960px) 24vw, 46vw", "data-astro-cid-3lw56grf": true })} <figcaption class="small" data-astro-cid-3lw56grf>${x.work.caption}</figcaption> </figure>`)} </div> <div class="panel__side" data-astro-cid-3lw56grf> ${masters[0]?.note && renderTemplate`<p data-astro-cid-3lw56grf>${masters[0].note}</p>`} <a class="btn"${addAttribute(INSTAGRAM, "href")} data-astro-cid-3lw56grf>Написати про запис</a> </div> </div> </details>`)} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Styles.astro", void 0);

const mask = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-mask.DvGYbJjw.jpg","width":1400,"height":1900,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-mask.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-mask.jpg");
							return target[name];
						}
					});

const flow = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-flow.ClZdO_qI.jpg","width":960,"height":960,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-flow.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-flow.jpg");
							return target[name];
						}
					});

const kozachka = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-kozachka.CZ7kTq3G.jpg","width":820,"height":1140,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-kozachka.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-kozachka.jpg");
							return target[name];
						}
					});

const tree = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-tree.DAov_CFg.jpg","width":1420,"height":1900,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-tree.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-tree.jpg");
							return target[name];
						}
					});

const thorns = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-thorns.CzqM2Lxm.jpg","width":1000,"height":1000,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-thorns.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-thorns.jpg");
							return target[name];
						}
					});

const cranes = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/work-cranes.BrunuVTj.jpg","width":1200,"height":1270,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-cranes.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/work-cranes.jpg");
							return target[name];
						}
					});

const $$Works = createComponent(($$result, $$props, $$slots) => {
  const BIG = "(min-width: 960px) 56vw, 100vw", SMALL = "(min-width: 960px) 40vw, 80vw";
  const works = [
    { area: "a", src: mask, sizes: BIG, reveal: true, calm: true, alt: "\u041A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u0430 \u043C\u0430\u0441\u043A\u0430 \u0434\u0435\u043C\u043E\u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445 \u0447\u0435\u0440\u0435\u043F\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0456", cap: "\u041C\u0430\u0441\u043A\u0430 \u0439 \u0447\u0435\u0440\u0435\u043F \u0443 \u043A\u043E\u043B\u044C\u043E\u0440\u0456, \u043F\u043B\u0435\u0447\u0435" },
    { area: "b", src: flow, sizes: SMALL, reveal: true, alt: "\u0427\u043E\u0440\u043D\u0456 \u043F\u043B\u0430\u0432\u043D\u0456 \u0444\u043E\u0440\u043C\u0438 \u0437 \u043A\u0440\u0430\u043F\u043A\u043E\u0432\u043E\u044E \u0442\u0456\u043D\u043D\u044E \u0432\u0456\u0434 \u043F\u043B\u0435\u0447\u0430 \u0434\u043E \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u044F", cap: "\u041F\u043B\u0430\u0432\u043D\u0456 \u0444\u043E\u0440\u043C\u0438 \u0437 \u043A\u0440\u0430\u043F\u043A\u043E\u0432\u043E\u044E \u0442\u0456\u043D\u043D\u044E, \u0443\u0441\u044F \u0440\u0443\u043A\u0430" },
    { area: "c", src: kozachka, sizes: SMALL, pos: "50% 30%", alt: "\u041F\u043E\u0441\u0442\u0430\u0442\u044C \u0443 \u0432\u0438\u0448\u0438\u0432\u0430\u043D\u0446\u0456 \u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u043E\u044E \u0441\u0442\u0440\u0456\u0447\u043A\u043E\u044E, \u0432\u0456\u043D\u043A\u043E\u043C \u0456 \u0448\u0430\u0431\u043B\u0435\u044E \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u0456", cap: "\u041F\u043E\u0441\u0442\u0430\u0442\u044C \u0443 \u0432\u0438\u0448\u0438\u0432\u0430\u043D\u0446\u0456 \u0437 \u0448\u0430\u0431\u043B\u0435\u044E, \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u044F" },
    { area: "d", src: tree, sizes: SMALL, reveal: true, pos: "50% 10%", alt: "\u0414\u0435\u0440\u0435\u0432\u043E \u0442\u043E\u043D\u043A\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E \u0437 \u043A\u043E\u0440\u0456\u043D\u043D\u044F\u043C, \u0449\u043E \u043E\u0431\u043F\u043B\u0456\u0442\u0430\u0454 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0447\u043D\u0443 \u0444\u0456\u0433\u0443\u0440\u0443, \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u0456", cap: "\u0414\u0435\u0440\u0435\u0432\u043E \u0439 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0456\u044F \u0442\u043E\u043D\u043A\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E, \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u044F" },
    { area: "e", src: thorns, sizes: SMALL, alt: "\u0421\u0443\u0446\u0456\u043B\u044C\u043D\u043E \u0447\u043E\u0440\u043D\u0435 \u0442\u0435\u0440\u043D\u044F \u0432\u0456\u0434 \u043F\u043B\u0435\u0447\u0430 \u0434\u043E \u043B\u0456\u043A\u0442\u044F", cap: "\u0422\u0435\u0440\u043D\u044F \u0441\u0443\u0446\u0456\u043B\u044C\u043D\u0438\u043C \u0447\u043E\u0440\u043D\u0438\u043C, \u0440\u0443\u043A\u0430" },
    { area: "f", src: cranes, sizes: BIG, reveal: true, alt: "\u0414\u0432\u0430 \u0436\u0443\u0440\u0430\u0432\u043B\u0456 \u0437 \u0440\u043E\u0437\u043A\u0440\u0438\u0442\u0438\u043C\u0438 \u043A\u0440\u0438\u043B\u0430\u043C\u0438 \u043D\u0430\u0434 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C\u0438 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438 \u043D\u0430 \u0441\u043F\u0438\u043D\u0456", cap: "\u0416\u0443\u0440\u0430\u0432\u043B\u0456 \u0439 \u043B\u043E\u0442\u043E\u0441\u0438, \u0441\u043F\u0438\u043D\u0430" }
  ];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "works", "rec": "R-007", "data-astro-cid-ibztcaso": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container wrap" data-astro-cid-ibztcaso> <div class="top" data-astro-cid-ibztcaso> <h2 data-astro-cid-ibztcaso>Роботи, які вже на шкірі</h2> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "class": "works-all", "data-astro-cid-ibztcaso": true }, { "default": ($$result3) => renderTemplate`Усі роботи` })} </div> <div class="wall" data-astro-cid-ibztcaso> ${works.map((w) => renderTemplate`<figure${addAttribute(`w w--${w.area}`, "class")} data-astro-cid-ibztcaso> ${renderComponent($$result2, "Photo", $$Photo, { "src": w.src, "alt": w.alt, "sizes": w.sizes, "reveal": w.reveal, "calm": w.calm, "position": w.pos, "class": "shot", "data-astro-cid-ibztcaso": true })} <figcaption class="small" data-astro-cid-ibztcaso>${w.cap}</figcaption> </figure>`)} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Works.astro", void 0);

const before = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/cover-before.gLUF0QGO.jpg","width":1080,"height":1080,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/cover-before.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/cover-before.jpg");
							return target[name];
						}
					});

const after = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/cover-after.BRCyNjcU.jpg","width":1080,"height":1080,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/cover-after.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/cover-after.jpg");
							return target[name];
						}
					});

const $$Coverup = createComponent(($$result, $$props, $$slots) => {
  const sizes = "(min-width: 960px) 56vw, 100vw";
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "coverup", "rec": "R-005", "data-astro-cid-yzqijfzg": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container grid wrap" data-astro-cid-yzqijfzg> <figure class="cmp" data-compare data-astro-cid-yzqijfzg> <div class="cmp__stage" data-astro-cid-yzqijfzg> ${renderComponent($$result2, "Photo", $$Photo, { "src": before, "alt": "\u0414\u043E: \u0431\u043B\u0456\u0434\u0435 \u0441\u0442\u0430\u0440\u0435 \u0442\u0430\u0442\u0443 \u0437 \u0447\u0435\u0440\u0435\u043F\u043E\u043C \u0456 \u0441\u0442\u0440\u0456\u0447\u043A\u043E\u044E \u043D\u0430 \u0433\u0440\u0443\u0434\u044F\u0445", "sizes": sizes, "class": "cmp__img", "data-astro-cid-yzqijfzg": true })} ${renderComponent($$result2, "Photo", $$Photo, { "src": after, "alt": "\u041F\u0456\u0441\u043B\u044F: \u043D\u0430 \u0442\u043E\u043C\u0443 \u0441\u0430\u043C\u043E\u043C\u0443 \u043C\u0456\u0441\u0446\u0456 \u0449\u0456\u043B\u044C\u043D\u0438\u0439 \u0441\u0438\u043D\u044C\u043E-\u0441\u0456\u0440\u0438\u0439 \u0447\u0435\u0440\u0435\u043F, \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0430\u043B\u044E\u043D\u043A\u0430 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E", "sizes": sizes, "class": "cmp__img cmp__after", "data-astro-cid-yzqijfzg": true })} <input type="range" min="0" max="100" value="50" step="1" aria-label="Порівняти до і після" data-astro-cid-yzqijfzg> <span class="cmp__grip" aria-hidden="true" data-astro-cid-yzqijfzg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-yzqijfzg><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" data-astro-cid-yzqijfzg></path></svg></span> </div> <figcaption class="small" data-astro-cid-yzqijfzg><span data-astro-cid-yzqijfzg>До</span><span data-astro-cid-yzqijfzg>Після</span></figcaption> </figure> <div class="txt" data-astro-cid-yzqijfzg> <h2 data-astro-cid-yzqijfzg>Перекриття старих тату</h2> <p data-astro-cid-yzqijfzg>Партак не вирок. У більшості випадків старе тату можна перекрити або оновити. Іноді варто частково видалити його лазером. Надішли фото, підберемо варіант.</p> <a class="btn"${addAttribute(INSTAGRAM, "href")} data-astro-cid-yzqijfzg>Показати старе тату</a> </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Coverup.astro", void 0);

const draw = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/process-draw.ChiNcV8O.jpg","width":1000,"height":1120,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/process-draw.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/process-draw.jpg");
							return target[name];
						}
					});

const koi = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/process-koi.Wnru7aAG.jpg","width":1350,"height":1600,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/process-koi.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/photos/process-koi.jpg");
							return target[name];
						}
					});

const $$Process = createComponent(($$result, $$props, $$slots) => {
  const q = "(min-width: 960px) 25vw, 100vw";
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "process", "rec": "R-010", "data-astro-cid-fz4tclxl": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-fz4tclxl><h2 data-astro-cid-fz4tclxl>Ескіз. Трансфер. Тату.</h2></div> <ol class="strip" data-astro-cid-fz4tclxl> <li data-astro-cid-fz4tclxl> ${renderComponent($$result2, "Photo", $$Photo, { "src": draw, "alt": "\u041C\u0430\u0439\u0441\u0442\u0435\u0440 \u043C\u0430\u043B\u044E\u0454 \u0435\u0441\u043A\u0456\u0437 \u0441\u0442\u0438\u043B\u0443\u0441\u043E\u043C \u043D\u0430 \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0456", "sizes": q, "class": "frame", "position": "30% 50%", "data-astro-cid-fz4tclxl": true })} <div class="t" data-astro-cid-fz4tclxl><h3 data-astro-cid-fz4tclxl>Ескіз</h3><p data-astro-cid-fz4tclxl>Обговорюємо ідею, стиль, розмір і місце, готуємо декілька варіантів.</p></div> </li> <li data-astro-cid-fz4tclxl> ${renderComponent($$result2, "Photo", $$Photo, { "src": koi, "only": "print", "alt": "\u0420\u0438\u0431\u043A\u0430 \u0439 \u0432\u0443\u0437\u043E\u043B \u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u043F\u043B\u0456\u0447\u0447\u0456, \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0456 \u0444\u0456\u043E\u043B\u0435\u0442\u043E\u0432\u0438\u043C", "sizes": q, "class": "frame", "position": "60% 60%", "tone": "--print-b:1.25;--print-c:1.5", "data-astro-cid-fz4tclxl": true })} <div class="t" data-astro-cid-fz4tclxl><h3 data-astro-cid-fz4tclxl>Трансфер</h3><p data-astro-cid-fz4tclxl>Переносимо ескіз на шкіру трансферним папером.</p></div> </li> <li data-astro-cid-fz4tclxl> ${renderComponent($$result2, "Photo", $$Photo, { "src": koi, "alt": "\u0422\u0430 \u0441\u0430\u043C\u0430 \u0440\u0443\u043A\u0430: \u0440\u0438\u0431\u043A\u0430 \u0439 \u0432\u0443\u0437\u043E\u043B \u0447\u0435\u0440\u0432\u043E\u043D\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E", "sizes": "(min-width: 960px) 50vw, 100vw", "class": "frame", "position": "60% 72%", "data-astro-cid-fz4tclxl": true })} <div class="t" data-astro-cid-fz4tclxl><h3 data-astro-cid-fz4tclxl>Тату</h3><p data-astro-cid-fz4tclxl>Працюємо стерильними інструментами.</p></div> </li> </ol> <div class="container prep" data-astro-cid-fz4tclxl> <div data-astro-cid-fz4tclxl> <h3 data-astro-cid-fz4tclxl>Перед сеансом</h3> <ul data-astro-cid-fz4tclxl><li data-astro-cid-fz4tclxl>Виспись</li><li data-astro-cid-fz4tclxl>Не вживай алкоголь за добу</li><li data-astro-cid-fz4tclxl>Поїж</li><li data-astro-cid-fz4tclxl>Пий достатньо води</li></ul> </div> <div data-astro-cid-fz4tclxl> <h3 data-astro-cid-fz4tclxl>Після</h3> <p data-astro-cid-fz4tclxl>Майстер пояснює догляд, можна звернутися по корекцію.</p> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-fz4tclxl": true }, { "default": ($$result3) => renderTemplate`Поради з догляду` })} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Process.astro", void 0);

const $$Reviews = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "reviews", "rec": "R-008", "data-astro-cid-bgwftent": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container wrap grid" data-astro-cid-bgwftent> <div class="top" data-astro-cid-bgwftent> <h2 data-astro-cid-bgwftent>4,9 у Google: 492 відгуки</h2> <p class="small muted" data-astro-cid-bgwftent>Рейтинг станом на 29.12.2026. Нижче відгуки клієнтів із сайту студії.</p> </div> ${REVIEWS.map((r, i) => renderTemplate`<figure${addAttribute(`r r${i}`, "class")} data-astro-cid-bgwftent> <blockquote data-astro-cid-bgwftent><p data-astro-cid-bgwftent>${r.text}</p></blockquote> <figcaption class="name" data-astro-cid-bgwftent>${r.name}</figcaption> </figure>`)} </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Reviews.astro", void 0);

const $$Faq = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "faq", "rec": "R-004", "data-astro-cid-z6gx6xcw": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container wrap grid" data-astro-cid-z6gx6xcw> <h2 data-astro-cid-z6gx6xcw>Що питають перед першим тату</h2> <div class="list" data-astro-cid-z6gx6xcw> ${FAQ.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-z6gx6xcw><summary data-astro-cid-z6gx6xcw>${f.q}</summary><p data-astro-cid-z6gx6xcw>${f.a}</p></details>`)} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Faq.astro", void 0);

const $$Certificate = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "certificate", "rec": "R-009", "data-astro-cid-ink5bgwm": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-ink5bgwm> <div class="sheet" data-astro-cid-ink5bgwm> <h2 data-astro-cid-ink5bgwm><span data-astro-cid-ink5bgwm>Сертифікат на тату від</span> <strong data-astro-cid-ink5bgwm>1000 грн</strong></h2> <div class="rules" data-astro-cid-ink5bgwm> <p data-astro-cid-ink5bgwm>Мінімальна сума 1000 грн. Майстра можна обрати одразу або залишити вибір власнику. Якщо сеанс коштує більше, різницю доплачують.</p> <div class="actions" data-astro-cid-ink5bgwm> <a class="btn"${addAttribute(INSTAGRAM, "href")} data-astro-cid-ink5bgwm>Замовити сертифікат</a> <a class="link"${addAttribute(PHONE, "href")} data-astro-cid-ink5bgwm>${PHONE_TEXT}</a> </div> </div> </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Certificate.astro", void 0);

const logo = new Proxy({"src":"/C:/Program%20Files/Git/veon-x/_astro/logo-paper.DB6ff7-m.png","width":480,"height":214,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/brand/logo-paper.png";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/assets/brand/logo-paper.png");
							return target[name];
						}
					});

const $$Contacts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "contacts", "rec": "R-003", "class": "on-violet", "data-astro-cid-7qny6o5v": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container wrap grid" data-astro-cid-7qny6o5v> <h2 data-astro-cid-7qny6o5v><span class="addr" data-astro-cid-7qny6o5v>Шевченка, 60/17</span> <span class="hours" data-astro-cid-7qny6o5v>Щодня з 11:00 до 19:00</span></h2> <div class="way" data-astro-cid-7qny6o5v> <p data-astro-cid-7qny6o5v>Львів, вул. Шевченка, 60/17</p> <a class="link"${addAttribute(MAP, "href")} target="_blank" rel="noopener" data-astro-cid-7qny6o5v>Відкрити на карті</a> </div> <div class="write" data-astro-cid-7qny6o5v> <h3 data-astro-cid-7qny6o5v>Що написати</h3> <p data-astro-cid-7qny6o5v>Ідея або референс, місце на тілі, приблизний розмір.</p> <div class="actions" data-astro-cid-7qny6o5v> <a class="btn"${addAttribute(INSTAGRAM, "href")} data-astro-cid-7qny6o5v>Написати в Instagram</a> <a class="call"${addAttribute(PHONE, "href")} data-astro-cid-7qny6o5v>${PHONE_TEXT}</a> </div> </div> </div> ` })} <footer class="on-violet foot" data-astro-cid-7qny6o5v> <div class="container foot__in small" data-astro-cid-7qny6o5v> <a class="foot__logo" href="#hero" data-astro-cid-7qny6o5v>${renderComponent($$result, "Image", $$Image, { "src": logo, "alt": "Hard Art Tattoo, \u043D\u0430 \u043F\u043E\u0447\u0430\u0442\u043E\u043A", "width": 128, "densities": [1, 2], "data-astro-cid-7qny6o5v": true })}</a> <ul data-astro-cid-7qny6o5v> <li data-astro-cid-7qny6o5v><a class="link"${addAttribute(INSTAGRAM, "href")} data-astro-cid-7qny6o5v>Instagram</a></li> <li data-astro-cid-7qny6o5v><a class="link"${addAttribute(TIKTOK, "href")} data-astro-cid-7qny6o5v>TikTok</a></li> <li data-astro-cid-7qny6o5v>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-7qny6o5v": true }, { "default": ($$result2) => renderTemplate`EN` })}</li> <li data-astro-cid-7qny6o5v>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": SOON, "class": "future-link--end", "data-astro-cid-7qny6o5v": true }, { "default": ($$result2) => renderTemplate`Політика конфіденційності` })}</li> </ul> </div> </footer> `;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/Contacts.astro", void 0);

const $$BottomBar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="bar" data-bar inert> <a class="btn"${addAttribute(INSTAGRAM, "href")}>Написати</a> <a class="bar__call"${addAttribute(PHONE, "href")}>Подзвонити</a> </div>`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/components/BottomBar.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    name: "Hard Art Tattoo",
    telephone: "+380960554044",
    address: { "@type": "PostalAddress", streetAddress: "\u0432\u0443\u043B. \u0428\u0435\u0432\u0447\u0435\u043D\u043A\u0430, 60/17", addressLocality: "\u041B\u044C\u0432\u0456\u0432", addressCountry: "UA" },
    openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "11:00", closes: "19:00" },
    sameAs: [INSTAGRAM, TIKTOK]
  };
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "lang": "uk", "title": "\u0422\u0430\u0442\u0443 \u041B\u044C\u0432\u0456\u0432: \u0441\u0442\u0443\u0434\u0456\u044F Hard Art Tattoo, 15 \u043C\u0430\u0439\u0441\u0442\u0440\u0456\u0432", "description": "\u0422\u0430\u0442\u0443-\u0441\u0442\u0443\u0434\u0456\u044F \u0443 \u041B\u044C\u0432\u043E\u0432\u0456: 15 \u043C\u0430\u0439\u0441\u0442\u0440\u0456\u0432, 21 \u0441\u0442\u0438\u043B\u044C, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 Google 4,9. \u041E\u0431\u0435\u0440\u0438 \u043C\u0430\u0439\u0441\u0442\u0440\u0430 \u0437\u0430 \u0441\u0442\u0438\u043B\u0435\u043C \u0430\u0431\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u0438\u0439 \u0441\u0442\u0430\u0440\u0435 \u0442\u0430\u0442\u0443. \u0428\u0435\u0432\u0447\u0435\u043D\u043A\u0430, 60/17, \u0449\u043E\u0434\u043D\u044F 11:00\u201319:00." }, { "default": ($$result2) => renderTemplate`   ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Styles", $$Styles, {})} ${renderComponent($$result2, "Works", $$Works, {})} ${renderComponent($$result2, "Coverup", $$Coverup, {})} ${renderComponent($$result2, "Process", $$Process, {})} ${renderComponent($$result2, "Reviews", $$Reviews, {})} ${renderComponent($$result2, "Faq", $$Faq, {})} ${renderComponent($$result2, "Certificate", $$Certificate, {})} ${renderComponent($$result2, "Contacts", $$Contacts, {})} ${renderComponent($$result2, "BottomBar", $$BottomBar, {})} ${renderScript($$result2, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro?astro&type=script&index=0&lang.ts")} `, "head": ($$result2) => renderTemplate(_a || (_a = __template(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(schema))), "header": ($$result2) => renderTemplate`${renderComponent($$result2, "Header", $$Header, { "slot": "header" })}` })}`;
}, "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro", void 0);

const $$file = "C:/Users/m515/Desktop/Veon/Hardarttattoo_com_ua/site/src/pages/index.astro";
const $$url = "/C:/Program Files/Git/veon-x";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page as a, baseService as b, parseQuality as p };

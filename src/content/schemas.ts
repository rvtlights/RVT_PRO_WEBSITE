import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "headlineAccent": z.string(),
        "subheadline": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string(),
        "note": z.string(),
        "card": z.object({
          "eyebrow": z.string(),
          "title": z.string(),
          "items": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        })
      }),
      "trust": z.object({
        "items": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "label": z.string()
        }))
      }),
      "services": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "process": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "num": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "about": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "card": z.object({
          "eyebrow": z.string(),
          "title": z.string(),
          "bodyPre": z.string(),
          "bodyPost": z.string(),
          "linkLabel": z.string(),
          "linkHref": z.string()
        })
      }),
      "quote": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "bullets": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "submitLabel": z.string(),
        "fineprint": z.string()
      })
    }),
    faq: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "sections": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "questions": z.array(z.object({
          "id": z.string(),
          "question": z.string(),
          "answer": z.string()
        }))
      })),
      "cta": z.object({
        "headline": z.string(),
        "body": z.string(),
        "buttonLabel": z.string(),
        "buttonHref": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;
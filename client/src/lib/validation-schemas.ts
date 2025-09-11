import { z } from "zod";
import { TFunction } from 'i18next';

// Dynamic validation schemas that use translation function
export const getBaseSchema = (t: TFunction) => {
  return z.object({
    fullName: z.string()
      .min(2, t('forms.unified_registration.validation.full_name_min'))
      .min(1, t('forms.unified_registration.validation.full_name_required')),
    dateOfBirth: z.string().min(1, t('forms.unified_registration.validation.date_of_birth_required')),
    timeOfBirth: z.string().optional(),
    placeOfBirth: z.string().min(1, t('forms.unified_registration.validation.place_of_birth_required')),
    gender: z.enum(["male", "female", "prefer-not-to-say"], {
      errorMap: () => ({ message: t('forms.unified_registration.validation.gender_required') })
    }),
    email: z.string()
      .min(1, t('forms.unified_registration.validation.email_required'))
      .email(t('forms.unified_registration.validation.email_invalid')),
    phone: z.string()
      .min(1, t('forms.unified_registration.validation.phone_required'))
      .min(10, t('forms.unified_registration.validation.phone_invalid')),
    city: z.string().min(1, t('forms.unified_registration.validation.city_required')),
    registrationType: z.enum(["consultancy", "webinar", "course"]),
  });
};

export const getConsultancySchema = (t: TFunction) => {
  return getBaseSchema(t).extend({
    preferredMode: z.enum(["in-person", "online"]).optional(),
    preferredDay: z.enum(["weekdays", "weekends", "flexible"]).optional(),
    preferredTime: z.enum(["morning", "afternoon", "evening"]).optional(),
    concernCategory: z.enum(["relationship", "parenting", "mental-awareness", "work-life-balance", "self-growth"]).optional(),
    concernDescription: z.string()
      .min(1, t('forms.unified_registration.validation.consultation_reason_required'))
      .optional(),
    consultancyConsent: z.boolean().optional(),
  });
};

export const getWebinarSchema = (t: TFunction) => {
  return getBaseSchema(t).extend({
    hearAbout: z.enum(["social", "word-of-mouth", "website", "other"]).optional(),
    motivation: z.enum(["healing", "relationships", "stress-wellness"]).optional(),
    areaOfInterest: z.enum(["personal-growth", "relationships", "stress-balance"]).optional(),
    expectations: z.array(z.string()).optional(),
    attendedBefore: z.boolean().optional(),
    receiveUpdates: z.boolean().optional(),
    webinarConsent: z.boolean().optional(),
  });
};

export const getCourseSchema = (t: TFunction) => {
  return getBaseSchema(t).extend({
    challenges: z.string().optional(),
    courseMotivation: z.string()
      .min(1, t('forms.unified_registration.validation.course_interest_required'))
      .optional(),
    balanceStruggles: z.string().optional(),
    courseExpectations: z.string()
      .min(1, t('forms.unified_registration.validation.expectations_required'))
      .optional(),
    learningFormat: z.enum(["online", "in-person", "hybrid"]).optional(),
    coachingInterest: z.string().optional(),
    happinessBlocks: z.string().optional(),
    desiredResults: z.string().optional(),
    problemSolvingStyle: z.string().optional(),
    sciencesInterest: z.string().optional(),
    courseConsent: z.boolean().optional(),
  });
};

export const getUnifiedSchema = (t: TFunction, registrationType: "consultancy" | "webinar" | "course") => {
  switch (registrationType) {
    case "consultancy":
      return getConsultancySchema(t);
    case "webinar":
      return getWebinarSchema(t);
    case "course":
      return getCourseSchema(t);
    default:
      return getBaseSchema(t);
  }
};

// Export static types for compile-time usage
export type BaseFormData = z.infer<ReturnType<typeof getBaseSchema>>;
export type ConsultancyFormData = z.infer<ReturnType<typeof getConsultancySchema>>;
export type WebinarFormData = z.infer<ReturnType<typeof getWebinarSchema>>;
export type CourseFormData = z.infer<ReturnType<typeof getCourseSchema>>;

// Create superset type for form usage - avoids keyof union issues
type ConsultancyExtras = Omit<ConsultancyFormData, keyof BaseFormData>;
type WebinarExtras = Omit<WebinarFormData, keyof BaseFormData>;
type CourseExtras = Omit<CourseFormData, keyof BaseFormData>;

export type UnifiedFormData = BaseFormData & Partial<ConsultancyExtras & WebinarExtras & CourseExtras>;
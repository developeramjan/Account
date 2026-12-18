import { AuditCheck, ProfileConfig } from '../types/profile';

export function evaluateProfileReadiness(profile: ProfileConfig): AuditCheck[] {
  const hasRealUsername =
    profile.username.trim().length > 0 &&
    profile.username.trim().toLowerCase() !== 'your-username';

  const hasNameAndHeadline =
    profile.displayName.trim().length >= 2 && profile.headline.trim().length >= 8;

  const hasBio = profile.bio.trim().length >= 20;

  const hasSkills = profile.selectedSkills.length >= 3;

  const hasFeaturedProject = profile.projects.some(
    (p) => p.name.trim().length > 0 && p.description.trim().length >= 8,
  );

  const hasSocialContact = Boolean(
    profile.socials.linkedin.trim() ||
      profile.socials.portfolio.trim() ||
      profile.socials.email.trim() ||
      profile.socials.twitter.trim() ||
      profile.socials.facebook.trim(),
  );

  return [
    {
      id: 'audit-username',
      passed: hasRealUsername,
      labelBn: 'আপনার আসল GitHub Username বসানো হয়েছে',
      labelEn: 'Real GitHub username is set',
      actionSection: 'identity',
    },
    {
      id: 'audit-headline',
      passed: hasNameAndHeadline,
      labelBn: 'নাম এবং পরিষ্কার ১-লাইনের হেডলাইন লেখা হয়েছে',
      labelEn: 'Display name and clear headline added',
      actionSection: 'identity',
    },
    {
      id: 'audit-bio',
      passed: hasBio,
      labelBn: 'সংক্ষিপ্ত ও অর্থবহ About / Bio লেখা হয়েছে',
      labelEn: 'Concise About / Bio written (20+ chars)',
      actionSection: 'about',
    },
    {
      id: 'audit-skills',
      passed: hasSkills,
      labelBn: 'কমপক্ষে ৩টি Tech Stack স্কিল সিলেক্ট করা হয়েছে',
      labelEn: 'At least 3 tech stack skills selected',
      actionSection: 'skills',
    },
    {
      id: 'audit-project',
      passed: hasFeaturedProject,
      labelBn: 'অন্তত ১টি Featured Project বর্ণনাসহ যোগ করা হয়েছে',
      labelEn: 'At least 1 featured project with description',
      actionSection: 'projects',
    },
    {
      id: 'audit-social',
      passed: hasSocialContact,
      labelBn: 'কমপক্ষে ১টি যোগাযোগ বা সোশ্যাল লিংক যোগ করা হয়েছে',
      labelEn: 'At least 1 contact or social link added',
      actionSection: 'socials',
    },
  ];
}

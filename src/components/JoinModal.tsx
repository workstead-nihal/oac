import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  X,
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Link as LinkIcon,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Heart,
  Handshake,
  ShoppingCart,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { submitJoinRequest } from '@/lib/submissions';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormType = 'member' | 'partner' | 'stall' | 'collab';

const formOptions: {
  type: FormType;
  title: string;
  desc: string;
  tag: string;
  icon: typeof User;
  color: string;
}[] = [
  { type: 'member', title: 'Become a Member', desc: 'Join the family as an anime fan', tag: 'Community', icon: Heart, color: '#D91515' },
  { type: 'partner', title: 'Partner / Sponsor', desc: 'Collaborate with OAC as a brand', tag: 'Brands', icon: Handshake, color: '#F3B334' },
  { type: 'stall', title: 'Setup a Stall', desc: 'Showcase at our events', tag: 'Exhibitors', icon: ShoppingCart, color: '#10B981' },
  { type: 'collab', title: 'Creator Collab', desc: 'Artists, cosplayers & content creators', tag: 'Creators', icon: PenTool, color: '#F3B334' },
];

const stallTypes = ['Food & Beverage', 'Merchandise', 'Anime Goods', 'Art Prints', 'Gaming', 'Other'];

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [selectedForm, setSelectedForm] = useState<FormType | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submission = useRef<{ signature: string; id: string } | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [organization, setOrganization] = useState('');
  const [stallType, setStallType] = useState('');
  const [volunteering, setVolunteering] = useState('');
  const [socialMediaId, setSocialMediaId] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [referral, setReferral] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedForm) {
          setSelectedForm(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen, selectedForm, onClose]);

  const resetForm = () => {
    submission.current = null;
    setName('');
    setEmail('');
    setPhone('');
    setCity('');
    setMessage('');
    setPortfolioUrl('');
    setOrganization('');
    setStallType('');
    setVolunteering('');
    setSocialMediaId('');
    setAgeRange('');
    setReferral('');
    setError(null);
  };

  const handleClose = () => {
    setSelectedForm(null);
    setSuccess(false);
    resetForm();
    onClose();
  };

  const handleBack = () => {
    setSelectedForm(null);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedForm || submitting) return;
    if (selectedForm === 'member' && !phone.trim()) {
      setError('Please enter your phone number to become a member.');
      return;
    }
    if (selectedForm === 'member' && !volunteering) {
      setError('Please select whether you are interested in volunteering.');
      return;
    }
    if (selectedForm === 'member' && (!city.trim() || !ageRange)) {
      setError('Please enter your city / college or school and select your age range.');
      return;
    }
    setSubmitting(true);
    setError(null);

    const payload: Record<string, string> = {
      form_type: selectedForm,
      name,
      email,
    };
    if (phone.trim()) payload.phone = phone.trim();
    if (city) payload.city = city;
    if (message) payload.message = message;
    if (selectedForm === 'member') {
      payload.social_media_id = socialMediaId.trim();
      payload.age_range = ageRange;
      payload.referral = referral.trim();
      payload.message = `Interested in volunteering: ${volunteering}${message ? `\n\n${message}` : ''}`;
    }
    if (selectedForm === 'collab' && portfolioUrl) payload.portfolio_url = portfolioUrl;
    if (selectedForm === 'partner' && organization) payload.organization = organization;
    if (selectedForm === 'stall') {
      if (organization) payload.organization = organization;
      if (stallType) payload.stall_type = stallType;
    }

    try {
      const signature = JSON.stringify(payload);
      if (submission.current?.signature !== signature) {
        submission.current = { signature, id: crypto.randomUUID() };
      }
      await submitJoinRequest({ ...payload, id: submission.current.id });
      setSuccess(true);
      resetForm();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong. Please try again or email info@joinoac.in.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const currentOption = formOptions.find((o) => o.type === selectedForm);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md animate-fade-in p-3 sm:p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-3xl bg-[#0B0D0C] border border-white/15 shadow-[0_0_60px_rgba(16,185,129,0.12)] animate-scale-in [scrollbar-width:thin]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle noise & Doomsday ambient glow */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
          <div className="absolute inset-0 noise-texture opacity-[0.025]" />
          <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#10B981]/10 rounded-full blur-[80px]" />
          <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#D91515]/10 rounded-full blur-[80px]" />
        </div>

        {/* Header gradient bar */}
        <div className="sticky top-0 z-20 h-1.5 bg-gradient-to-r from-[#10B981] via-[#F3B334] to-[#D91515]" />

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-[#D91515] hover:border-[#D91515] flex items-center justify-center text-gray-400 hover:text-white transition-colors z-20"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="relative z-10 p-6 sm:p-8">
          {/* Success state */}
          {success ? (
            <div className="text-center py-8 sm:py-10">
              <div className="w-20 h-20 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 size={44} className="text-[#34D399]" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F3B334] mb-2">
                Application Received
              </p>
              <h3 className="font-display text-4xl text-white mb-3">You're In!</h3>
              <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out to the Odisha Anime Community. We'll get back
                to you soon. Welcome to the family!
              </p>
              <button
                onClick={handleClose}
                className="mt-8 px-8 py-3.5 rounded-full bg-[#D91515] text-white font-semibold hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-all glow-red"
              >
                Done
              </button>
            </div>
          ) : !selectedForm ? (
            <>
              {/* Form selection */}
              <div className="text-center mb-7 px-8 sm:px-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 mb-4">
                  <Sparkles size={12} className="text-[#34D399]" />
                  <span className="text-[10px] sm:text-[11px] text-[#34D399] font-semibold uppercase tracking-[0.16em]">
                    Step 1 of 2 · Choose Track
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl text-white mb-2 tracking-wide">
                  Join the <span className="text-gradient-gold">Community</span>
                </h2>
                <p className="text-sm text-gray-400 max-w-md mx-auto">
                  Choose how you'd like to be part of OAC. We can't wait to meet you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {formOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.type}
                      onClick={() => setSelectedForm(option.type)}
                      className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#F3B334]/45 hover:bg-white/[0.06] transition-all duration-300 text-left hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 border border-white/10"
                          style={{ backgroundColor: `${option.color}18` }}
                        >
                          <Icon size={22} style={{ color: option.color }} />
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                          {option.tag}
                        </span>
                      </div>

                      <div>
                        <p className="text-white font-semibold text-base group-hover:text-[#F3B334] transition-colors">
                          {option.title}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                          {option.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-medium text-gray-500 group-hover:text-white transition-colors">
                        <span>Continue</span>
                        <ArrowRight size={15} className="group-hover:translate-x-1 group-hover:text-[#F3B334] transition-all" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-center">
                <p className="text-xs text-gray-500">
                  Looking for regional WhatsApp groups or socials?{' '}
                  <a
                    href="https://joinoac.in/links/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F3B334] hover:underline font-medium"
                  >
                    Visit OAC Links →
                  </a>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Form top bar */}
              <div className="flex items-center justify-between gap-3 mb-5 pr-12">
                <button
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:text-[#F3B334] hover:border-[#F3B334]/40 transition-colors"
                >
                  <ArrowLeft size={14} />
                  Back to options
                </button>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#34D399]">
                  Step 2 of 2
                </span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10"
                  style={{ backgroundColor: `${currentOption?.color}18` }}
                >
                  {(() => {
                    const Icon = currentOption?.icon ?? User;
                    return <Icon size={22} style={{ color: currentOption?.color }} />;
                  })()}
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-white leading-none tracking-wide">
                    {currentOption?.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">{currentOption?.desc}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <Field icon={User} label="Full Name" required>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                    />
                  </Field>

                  {selectedForm === 'member' ? (
                    <Field icon={User} label="Age range" required>
                      <select
                        required
                        aria-label="Age range"
                        value={ageRange}
                        onChange={(e) => setAgeRange(e.target.value)}
                        className="w-full bg-[#0B0D0C] text-white outline-none text-sm"
                      >
                        <option value="">Select your age range</option>
                        {['Under 13', '13–17', '18–24', '25–34', '35+'].map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </Field>
                  ) : (
                    /* Email paired on desktop for non-member forms */
                    <Field icon={Mail} label="Email" required>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>
                  )}
                </div>

                {selectedForm === 'member' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <Field icon={Mail} label="Email" required>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>

                    {/* Phone */}
                    <Field icon={Phone} label="Phone" required>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90000 00000"
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>
                  </div>
                )}

                {selectedForm !== 'member' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <Field icon={Phone} label="Phone (optional)">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90000 00000"
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>

                    {/* City */}
                    <Field icon={MapPin} label="City (optional)">
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Bhubaneswar"
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>
                  </div>
                )}

                {selectedForm === 'member' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* City */}
                      <Field icon={MapPin} label="City / College or School" required>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Bhubaneswar"
                          className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                        />
                      </Field>

                      <Field icon={LinkIcon} label="Social media ID (optional)">
                        <input
                          type="text"
                          value={socialMediaId}
                          onChange={(e) => setSocialMediaId(e.target.value)}
                          placeholder="e.g. Instagram @yourhandle"
                          maxLength={200}
                          className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                        />
                      </Field>
                    </div>

                    <Field icon={User} label="How did you find us? (optional)">
                      <input
                        type="text"
                        value={referral}
                        onChange={(e) => setReferral(e.target.value)}
                        placeholder="e.g. Instagram, a friend, an event"
                        maxLength={300}
                        className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                      />
                    </Field>
                  </>
                )}

                {/* Organization (partner / stall) */}
                {(selectedForm === 'partner' || selectedForm === 'stall') && (
                  <Field icon={Building2} label={selectedForm === 'partner' ? 'Organization / Brand' : 'Stall Name'} required>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={selectedForm === 'partner' ? 'Your company or brand' : 'Your stall name'}
                      className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                    />
                  </Field>
                )}

                {/* Stall type */}
                {selectedForm === 'stall' && (
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                      Stall Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {stallTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setStallType(type)}
                          className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                            stallType === type
                              ? 'bg-[#D91515] border-[#D91515] text-white glow-red'
                              : 'bg-white/[0.03] border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Portfolio URL (collab) */}
                {selectedForm === 'collab' && (
                  <Field icon={LinkIcon} label="Portfolio / Social Link (optional)">
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://instagram.com/yourart"
                      className="w-full bg-transparent text-white placeholder-gray-600 outline-none text-sm"
                    />
                  </Field>
                )}

                {selectedForm === 'member' && (
                  <fieldset>
                    <legend className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                      Interested in volunteering? <span className="text-[#D91515]">*</span>
                    </legend>
                    <div className="grid grid-cols-3 gap-2.5">
                      {['Yes', 'No', 'Maybe'].map((option) => {
                        const selected = volunteering === option;
                        return (
                          <label
                            key={option}
                            className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                              selected
                                ? 'bg-[#F3B334]/15 border-[#F3B334] text-[#F3B334]'
                                : 'bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25'
                            }`}
                          >
                            <input
                              type="radio"
                              name="volunteering"
                              value={option}
                              required
                              checked={selected}
                              onChange={(e) => setVolunteering(e.target.value)}
                              className="accent-[#F3B334]"
                            />
                            {option}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                    Message (optional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder={
                      selectedForm === 'member'
                        ? 'Tell us about yourself — your favorite anime, what you love...'
                        : selectedForm === 'partner'
                        ? 'Tell us about your brand and how you\'d like to collaborate...'
                        : selectedForm === 'stall'
                        ? 'What would you like to showcase at our events?'
                        : 'Tell us about your work and what kind of collaboration you\'re looking for...'
                    }
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-[#10B981]/60 focus:bg-white/[0.05] text-sm resize-none transition-colors"
                  />
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#D91515]/10 border border-[#D91515]/35 text-sm text-[#ff6b6b]">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-[#D91515] text-white font-semibold text-base hover:bg-[#F3B334] hover:text-[#0C0C0C] transition-all duration-300 glow-red disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  required,
  children,
}: {
  icon: typeof User;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="group">
      <label className="block text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wider">
        {label} {required && <span className="text-[#D91515]">*</span>}
      </label>
      <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 focus-within:border-[#10B981]/60 focus-within:bg-white/[0.05] transition-colors">
        <Icon size={17} className="text-gray-500 group-focus-within:text-[#F3B334] flex-shrink-0 transition-colors" />
        {children}
      </div>
    </div>
  );
}

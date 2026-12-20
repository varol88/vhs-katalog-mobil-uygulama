import { Building2, Award, Factory, Users, Calendar, Palette, Phone, ShieldCheck } from 'lucide-react';
import type { ColorItem, CompanyInfo } from '../types';

interface AboutViewProps {
  company: CompanyInfo;
  colorScale: ColorItem[];
}

export function AboutView({ company, colorScale }: AboutViewProps) {
  return (
    <div className="min-h-full bg-[#F4F6F9] pb-24">
      <div className="bg-[#14171F] text-white px-4 pt-5 pb-6 rounded-b-[28px] shadow-md">
        <div className="flex items-center gap-3">
          <div className="px-3 py-2 rounded-2xl bg-[#FFD100] text-[#14171F] font-black text-lg tracking-wider">
            VHS
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#FFD100] uppercase tracking-widest">
              {company.brandTag}
            </p>
            <h1 className="text-sm font-extrabold leading-snug">{company.name}</h1>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="bg-white/8 border border-white/10 rounded-2xl p-2.5">
            <Calendar className="w-4 h-4 text-[#FFD100] mb-1" />
            <p className="font-mono-code text-sm font-extrabold">{company.founded}</p>
            <p className="text-[10px] text-slate-400">Kuruluş</p>
          </div>
          <div className="bg-white/8 border border-white/10 rounded-2xl p-2.5">
            <Factory className="w-4 h-4 text-[#FFD100] mb-1" />
            <p className="font-mono-code text-sm font-extrabold">{company.factoryArea}</p>
            <p className="text-[10px] text-slate-400">Kapalı Alan</p>
          </div>
          <div className="bg-white/8 border border-white/10 rounded-2xl p-2.5">
            <Users className="w-4 h-4 text-[#FFD100] mb-1" />
            <p className="font-mono-code text-sm font-extrabold">{company.employees}</p>
            <p className="text-[10px] text-slate-400">Uzman Kadro</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* About Us */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-amber-500" />
            Firma Profili
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">{company.aboutTr}</p>
        </div>

        {/* Certificates & Quality */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            Kalite Sertifikaları & Testler
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">{company.certificatesTr}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['Dayanıklılık Testi', 'Basınç-Gerilim Testi', 'Yük & Çevrim Testi', 'Yüzey İşleme Testi'].map(
              (t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[10px] font-bold"
                >
                  <ShieldCheck className="w-3 h-3" />
                  {t}
                </span>
              )
            )}
          </div>
        </div>

        {/* Interactive RAL Color Scale */}
        <div id="ral-scale" className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-amber-500" />
              VHS Ürün Renk Skalası (Sayfa 106)
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Kapı & pencere kolları, menteşeler ve kapak grupları için <span className="font-mono-code font-bold">(XX)</span> renk kodları:
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {colorScale.map((c) => (
              <div
                key={c.code}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70"
              >
                <span
                  className="w-8 h-8 rounded-xl border border-slate-300 shrink-0 shadow-inner"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate">
                    {c.nameTr}
                  </p>
                  <p className="text-[10px] font-mono-code text-slate-500">
                    Kod: {c.code} • {c.ral}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-[#14171F] text-white rounded-2xl p-4 space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD100] flex items-center gap-1.5">
            <Phone className="w-4 h-4" />
            İletişim
          </h2>
          <p className="text-xs font-bold">{company.name}</p>
          <p className="text-xs text-slate-300 font-mono-code">Faks: {company.fax}</p>
          <p className="text-[11px] text-slate-400">
            Kaynak: VHS Ana Ürün Kataloğu — Part of Yale ({company.catalogPages} Sayfa)
          </p>
        </div>
      </div>
    </div>
  );
}

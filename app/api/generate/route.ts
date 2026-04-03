import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { wardSituation, jurisdiction, familyComposition, financialSituation, careNeeds, urgency } = await req.json();

    const prompt = `You are an expert elder law and guardianship attorney. Generate comprehensive guardianship and elder law planning documents.

## INPUT
- **Ward Situation:** ${wardSituation || 'Not specified'}
- **State Jurisdiction:** ${jurisdiction || 'Not specified — provide general analysis'}
- **Family Composition:** ${familyComposition || 'Not specified'}
- **Financial Situation:** ${financialSituation || 'Not specified'}
- **Care Needs:** ${careNeeds || 'Not specified'}
- **Urgency:** ${urgency}

## OUTPUT FORMAT
Produce comprehensive guardianship and elder law planning documents in markdown:

### 📋 CASE ASSESSMENT
- Summary of the ward's situation and needs
- Least restrictive alternative analysis (why guardianship is necessary)
- Incapacitation basis and evidence needed
- Recommended guardianship type (plenary vs. limited)

---

### 📄 GUARDIANSHIP PETITION DRAFT
Draft petition for ${jurisdiction || 'the applicable state'} probate/family court including:
- Caption and case style
- Petitioner's identity and relationship to ward
- Allegations establishing incapacity
- Basis for guardianship necessity
- Powers requested (personal care, healthcare, financial)
- Nomination of guardian (if any family consensus)
- Verification and signature blocks
- Emergency/expedited hearing request (if ${urgency} applies)

---

### 🏥 CARE PLAN
Comprehensive care plan for the ward:
| Domain | Current Need | Proposed Guardian Action | Resources Needed |
|--------|-------------|------------------------|----------------|
| Medical | | | |
| Daily Living | | | |
| Financial | | | |
| Social/Emotional | | | |
| Safety | | | |

---

### 💰 FINANCIAL AUTHORIZATION
Guardianship financial management framework:
- Inventory of ward's assets (${financialSituation || 'described above'})
- Proposed management approach
- Account access authorization language
- Expenditure authorization limits
- Reporting requirements to court
- Bond requirements (if applicable)

---

### 📋 STATE-SPECIFIC FORMS CHECKLIST
Checklist of required forms for ${jurisdiction || 'most states'}:
- [ ] Petition for Guardianship (form #__)
- [ ] physician's Certificate of Incapacity
- [ ] Confidential Guardianship Questionnaire
- [ ] Bond application (if required)
- [ ] Initial guardianship plan
- [ ] Citation/Notice of Hearing
- [ ] Acceptance of Guardian
- [ ] Court visitor report (court-appointed investigator)
- [ ] Priority of appointment (spouse > adult child > other relative)
- Filing fees and deadlines

---

### ⚖️ ATTORNEY REFERRAL GUIDE
For ${jurisdiction || 'most jurisdictions'}:
- Where to find elder law specialists
- Bar association referral services
- Legal aid organizations serving seniors
- Legalzoom / self-help resources (if pro se)
- Relevant state bar sections
- Guardianship monitoring programs

---

### ⏱️ TIMELINE & DEADLINES
Based on ${urgency} level:
| Phase | Action | Deadline |
|-------|--------|---------|
| Pre-filing | Gather medical records | ASAP |
| Filing | File petition | Immediately |
| Citation | Serve notice on family | Within __ days |
| Hearing | Court hearing | Based on jurisdiction |
| Post-appointment | Bond, inventory | Within 30-90 days |

---

### 📝 IMPORTANT LEGAL NOTES
- Distinction between guardianship of person vs. estate
- Limited guardianship preference under ADA principles
- Ward's right to counsel and to contest guardianship
- Supported decision-making alternatives to consider
- Annual reporting requirements

---

DISCLAIMER: This is an informational document generator for planning purposes only. Guardianship proceedings are highly jurisdiction-specific and emotionally significant. Consult a licensed elder law or probate attorney in ${jurisdiction || 'the applicable state'} before filing any documents.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 4000,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}

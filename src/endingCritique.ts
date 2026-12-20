import type { ChallengeId } from './challenges/types'
import type { School, Text } from './types'

/*
 * Shown under each ending: the strongest well-known criticism of the road the
 * player leaned towards, and how its defenders answer. The point is that no
 * ending is a trophy — every school has a serious objection to face.
 */

export type Critique = {
  objection: Text
  reply: Text
  challenge?: ChallengeId
}

export const critiques: Record<School | 'fractured', Critique> = {
  stoic: {
    objection: {
      az: 'Passivlik təhlükəsi: yalnız mühakiməm məndən asılıdırsa, niyə ədalətsizliyə qarşı mübarizə aparım? Tənqidçilər deyir ki, “dəyişə bilmədiyini qəbul et” düşüncəsi zülmlə barışmağa çevrilə bilər.',
      en: 'The risk of passivity: if only my judgements are up to me, why fight injustice? Critics say “accept what you cannot change” can slide into making peace with oppression.',
    },
    reply: {
      az: 'Stoiklər ədaləti dörd əsas fəzilətdən biri sayırdı və ictimai həyatdan qaçmırdı: Seneka dövlət işində idi, Mark Avreli imperator idi. Daxili sakitlik hərəkəti əvəz etmək üçün yox, onu qorxu və qəzəbdən təmizləmək üçündür.',
      en: 'The Stoics counted justice among the four cardinal virtues and did not flee public life: Seneca served the state, Marcus Aurelius was emperor. Inner calm is meant not to replace action but to free it from fear and rage.',
    },
    challenge: 'free-will',
  },
  utilitarian: {
    objection: {
      az: 'İnsanların ayrılığı: Con Rouls (1971) yazırdı ki, utilitarizm insanlar arasındakı fərqi ciddi qəbul etmir — birinin itkisini başqasının qazancı ilə “ödəyir”. Orqan köçürmə və günahsızın cəzalandırılması halları bunu kəskin göstərir.',
      en: 'The separateness of persons: John Rawls (1971) wrote that utilitarianism does not take seriously the distinction between persons — it “pays for” one person’s loss with another’s gain. The transplant and scapegoat cases show this sharply.',
    },
    reply: {
      az: 'Bəziləri qaydalara baxmağı təklif edir (qayda utilitarizmi): xəstə öldürən xəstəxanalar hamını daha bədbəxt edər. Başqaları, məsələn Piter Sinqer, bu hallarda intuisiyalarımıza güvənməməyi təklif edir.',
      en: 'Some propose judging rules instead (rule utilitarianism): hospitals that kill patients would make everyone worse off. Others, such as Peter Singer, propose distrusting our intuitions in these cases.',
    },
    challenge: 'harm',
  },
  kantian: {
    objection: {
      az: 'Sərtlik: Benjamen Konstan Kantdan soruşdu — qapıdakı qatilə dostunun harada gizləndiyi barədə yalan danışmaq da yanlışdırmı? Kant (1797) “bəli” dedi. Çoxları bunu qəbuledilməz sayır; vəzifələr toqquşanda da Kant aydın yol göstərmir.',
      en: 'Rigidity: Benjamin Constant asked Kant whether lying to a murderer at the door about where your friend is hiding is wrong too. Kant (1797) said yes. Many find that unacceptable; and when duties clash, Kant gives no clear guidance.',
    },
    reply: {
      az: 'Kristin Korsqaard (1986) göstərir ki, ümumi qanun formulu qatilə yalan deməyə icazə verə bilər: o özü səni aldadaraq soruşur və aldadılacağı vəziyyətə özü düşür. O, şərlə üz-üzə qalanda tətbiq olunan “iki səviyyəli” baxış təklif edir. Mütləq və qeyri-mütləq vəzifələrin fərqi də toqquşmaları azaldır.',
      en: 'Christine Korsgaard (1986) argues that the universal law formula can permit lying to the murderer: he is himself deceiving you in asking, and so puts himself in a position to be deceived. She proposes a “two-level” view for dealing with evil. The distinction between perfect and imperfect duties also softens conflicts.',
    },
    challenge: 'harm',
  },
  existential: {
    objection: {
      az: 'Hazır dəyərlər yoxdursa, niyə bir seçim digərindən yaxşı olsun? “Səmimiyyət” özü də gizlicə gətirilmiş dəyər deyilmi? Tənqidçilər deyir ki, radikal azadlıq hər şeyə haqq qazandıra bilər.',
      en: 'If there are no given values, why is any choice better than another? Is “authenticity” not itself a value smuggled in? Critics say radical freedom can justify anything.',
    },
    reply: {
      az: 'Sartr (1946) deyirdi ki, öz azadlığını istəyən başqalarının azadlığını da istəməlidir. Simona de Bovuar “İkimənalılığın etikası”nda (1947) bunu inkişaf etdirdi: başqalarını azadlıqdan məhrum edən seçim özünə ziddir.',
      en: 'Sartre (1946) held that whoever wills their own freedom must will the freedom of others too. Simone de Beauvoir developed this in The Ethics of Ambiguity (1947): a choice that robs others of freedom contradicts itself.',
    },
    challenge: 'free-will',
  },
  virtue: {
    objection: {
      az: 'Yol göstərmə problemi: “fəzilətli insan nə edərdisə, onu et” çətin anda nə etməli olduğunu demir. Üstəlik, hansı xüsusiyyətlərin fəzilət sayıldığı mədəniyyətdən mədəniyyətə dəyişir.',
      en: 'The guidance problem: “do what a virtuous person would do” does not tell you what to do in a hard case. And which traits count as virtues varies between cultures.',
    },
    reply: {
      az: 'Rozalind Herstxaus (“Fəzilət etikası haqqında”, 1999) göstərir ki, fəzilət dili konkret qaydalar verir: “dürüst ol”, “qəddar olma”. Aristotelin “praktik müdriklik” (fronesis) anlayışı isə məhz qayda çatmayan yerdə doğru qərarı tapmaq bacarığıdır.',
      en: 'Rosalind Hursthouse (On Virtue Ethics, 1999) shows that the language of virtue gives concrete rules: “be honest”, “do not be cruel”. And Aristotle’s “practical wisdom” (phronesis) is precisely the skill of finding the right act where rules run out.',
    },
    challenge: 'harm',
  },
  buddhist: {
    objection: {
      az: 'Mən yoxdursa, məsuliyyəti kim daşıyır, azadlığa kim çatır? Bu sualı hökmdar Milinda rahib Naqasenaya vermişdi. Bəziləri həm də soruşur: bağlılıqdan azad olmaq insanlara qarşı laqeydlik deyilmi?',
      en: 'If there is no self, who is responsible, and who is liberated? King Milinda put this question to the monk Nāgasena. Some also ask: is freedom from attachment not indifference to people?',
    },
    reply: {
      az: '“İki həqiqət” təlimi: “mən” gündəlik səviyyədə real addır, son səviyyədə isə dəyişən prosesdir — məsuliyyət gündəlik səviyyədə işləyir. Buddizmdə imtina insanlardan yox, həris istəkdəndir; mərhəmət (karuna) yolun mərkəzindədir.',
      en: 'The doctrine of “two truths”: “I” is a real name at the everyday level and a changing process at the ultimate level — responsibility works at the everyday level. In Buddhism one lets go of craving, not of people; compassion (karuṇā) is at the centre of the path.',
    },
    challenge: 'self',
  },
  fractured: {
    objection: {
      az: 'Seçimlərin bir məktəbə meyl etmədi. Bu, ardıcılsızlıq ola bilər: bir gün nəticəyə, ertəsi gün qaydaya baxmaq.',
      en: 'Your choices did not lean towards one school. That may be inconsistency: looking at results one day and at rules the next.',
    },
    reply: {
      az: 'Və ya plüralizm: bir neçə dəyərin həqiqətən önəmli olduğunu və bəzən toqquşduğunu qəbul etmək (İsaya Berlin). Özündən soruş: iki prinsipin toqquşanda qərarı nə verdi?',
      en: 'Or pluralism: accepting that several values really matter and sometimes clash (Isaiah Berlin). Ask yourself: when two of your principles collided, what decided?',
    },
  },
}

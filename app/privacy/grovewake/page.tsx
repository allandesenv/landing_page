import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade / Privacy Policy | Grovewake",
  description: "Política de privacidade do Grovewake, da Zenith IT, em português e inglês.",
  alternates: { canonical: "https://zenith-it.vercel.app/privacy/grovewake" },
  robots: { index: false, follow: true }
};

const sections = [
  [
    "Responsável e escopo",
    "Controller and scope",
    "Grovewake: Defesa do Bosque (br.com.zenithit.grovewake) é um jogo de estratégia desenvolvido pela Zenith IT. Esta política descreve a versão Android 1.0.3 e seus serviços opcionais. O jogo principal funciona offline, sem cadastro ou conta própria Zenith IT. A disponibilidade de funções conectadas depende da idade declarada, região, conexão, configuração do dispositivo e escolhas de privacidade.",
    "Grovewake: Forest Defense (br.com.zenithit.grovewake) is a strategy game developed by Zenith IT. This policy describes Android version 1.0.3 and its optional services. Core gameplay works offline without registration or a Zenith IT account. Connected features depend on declared age, region, connectivity, device settings and privacy choices."
  ],
  [
    "Dados no dispositivo",
    "On-device data",
    "O jogo guarda localmente preferências, faixa etária declarada, escolhas de privacidade, tutorial, partidas, progresso, pontuações e conquistas locais e benefícios cosméticos. Não solicita data de nascimento completa na triagem. A personalização pode ser conquistada em uma vitória ou por anúncio recompensado elegível, sem vantagem no combate. Os dados locais não são sincronizados com um servidor próprio da Zenith IT. Apagar dados ou desinstalar o aplicativo pode eliminar o progresso; não há promessa de recuperação em nuvem.",
    "The game stores preferences, declared age band, privacy choices, tutorial state, runs, progress, local scores and achievements, and cosmetic benefits on the device. The age screen does not request a full birth date. Cosmetics may be earned through a victory or an eligible rewarded ad, without combat advantages. Local data is not synced to a Zenith IT server. Clearing app data or uninstalling may remove progress; cloud recovery is not promised."
  ],
  [
    "Google Play Games",
    "Google Play Games",
    "Para usuários que declaram ter 18 anos ou mais e atendem às demais condições, o Google Play Games pode iniciar autenticação automaticamente e disponibilizar rankings e conquistas. O Google pode tratar identificadores e perfil do jogador, estado de autenticação, pontuações e conquistas para prestar o serviço. O jogo não exige login para jogar. Ranking e conquistas locais podem ser usados sem autenticação. Dados de ranking e perfil podem ficar visíveis a outros jogadores conforme as configurações do Google Play Games. A conta Google é gerenciada pelo Google, não pela Zenith IT.",
    "For users who declare they are 18 or older and meet other eligibility conditions, Google Play Games may automatically initiate authentication and provide leaderboards and achievements. Google may process player identifiers and profile, authentication state, scores and achievements to provide these services. Login is not required for gameplay. Local scores and achievements are available without authentication. Leaderboard and profile data may be visible to other players according to Google Play Games settings. Google accounts are managed by Google, not Zenith IT."
  ],
  [
    "Anúncios e escolhas de privacidade",
    "Advertising and privacy choices",
    "O jogo integra Google AdMob e User Messaging Platform (UMP) para anúncios intersticiais em transições de resultado e anúncios recompensados opcionais. Conforme elegibilidade, região e escolhas de privacidade, esses serviços podem processar endereço IP, localização aproximada derivada do IP, identificadores técnicos de dispositivo ou instalação, informações de interação com anúncios, diagnósticos e escolhas de consentimento para entrega, medição, segurança e prevenção de fraude. A configuração comercial usa tratamento contextual/restrito para menores declarados e não solicita anúncios quando a idade é desconhecida ou não declarada. Os anúncios não são necessários para jogar. A seção de privacidade do jogo permite revisar escolhas de idade e, quando disponível, opções UMP. Alterar uma faixa etária previamente elegível pode exigir reiniciar o jogo. A ausência de permissão de ID publicitário não significa ausência de todos os identificadores técnicos.",
    "The game integrates Google AdMob and User Messaging Platform (UMP) for interstitial ads at result transitions and optional rewarded ads. Depending on eligibility, region and privacy choices, these services may process IP addresses, coarse location derived from IP, technical device or installation identifiers, ad interactions, diagnostics and consent choices for delivery, measurement, security and fraud prevention. The commercial configuration uses restricted/contextual treatment for declared minors and does not request ads when age is unknown or undisclosed. Ads are not required to play. The in-game privacy section allows users to review age choices and, when available, UMP options. Changing a previously eligible age band may require restarting the game. Absence of advertising ID permission does not mean that all technical identifiers are absent."
  ],
  [
    "Firebase Analytics e Crashlytics",
    "Firebase Analytics and Crashlytics",
    "Para adultos elegíveis, Firebase Analytics e Crashlytics são opcionais, com escolhas separadas e coleta configurada como desativada por padrão. Analytics pode tratar eventos de uso do jogo, informações de aplicativo, dispositivo e identificadores de instalação para compreender e melhorar a experiência. Crashlytics pode tratar registros de falhas, informações técnicas de sessão e dispositivo e identificadores de instalação para diagnosticar problemas. A revogação das escolhas desativa a coleta correspondente conforme o funcionamento do serviço; em determinadas situações pode exigir reiniciar o jogo. Revogar a coleta não apaga automaticamente dados já enviados.",
    "For eligible adults, Firebase Analytics and Crashlytics are optional, with separate choices and collection configured off by default. Analytics may process game usage events, app and device information, and installation identifiers to understand and improve the experience. Crashlytics may process crash reports, technical session and device information, and installation identifiers to diagnose problems. Withdrawing a choice disables the relevant collection according to the service behavior; in some circumstances restarting the game may be required. Withdrawal does not automatically delete data already sent."
  ],
  [
    "Crianças e adolescentes",
    "Children and teenagers",
    "O público pretendido é de 9 anos ou mais, sujeito à classificação indicativa e às regras locais. O jogo solicita apenas uma faixa etária (menos de 13, 13 a 17, 18 ou mais, ou preferência por não informar). A escolha é neutra e não informar não impede jogar. A configuração não presume maioridade: idade desconhecida ou não informada bloqueia a inicialização opcional de anúncios e serviços online. Menores declarados não recebem Play Games ou telemetria opcionais e a configuração de anúncios aplica tratamento infantil/restrito. O uso de anúncios para menores depende dos requisitos legais e das políticas aplicáveis; a configuração técnica não constitui certificação de conformidade. Pais e responsáveis podem entrar em contato para exercer direitos ou esclarecer dúvidas. Quando a lei exigir autorização de responsável ou outras salvaguardas, essas exigências devem ser atendidas antes da disponibilização do tratamento correspondente.",
    "The intended audience is ages 9 and older, subject to store ratings and local rules. The game requests only an age band (under 13, 13–17, 18 or older, or prefer not to disclose). The choice is neutral and declining does not prevent gameplay. The configuration does not assume adulthood: unknown or undisclosed age blocks optional advertising and online service initialization. Declared minors do not receive optional Play Games or telemetry, and the advertising configuration applies child/restricted treatment. Advertising for minors depends on applicable legal and policy requirements; technical configuration is not certification of compliance. Parents and guardians may contact us to exercise rights or ask questions. Where law requires guardian authorization or other safeguards, those requirements must be met before the corresponding processing is made available."
  ],
  [
    "Finalidades, bases e compartilhamento",
    "Purposes, legal bases and sharing",
    "Tratamos informações para executar as funções solicitadas, manter preferências, proteger a segurança e melhorar o jogo, quando permitido. Consentimento é utilizado quando exigido, incluindo escolhas opcionais descritas acima; outras bases legais podem ser aplicáveis à execução do serviço, segurança e cumprimento de obrigações legais. Google Play Games, AdMob, UMP, Firebase e Google Analytics podem receber dados para suas respectivas finalidades, conforme seus termos, configurações e políticas. Esses provedores podem tratar dados fora do país do usuário. A Zenith IT não vende listas de dados pessoais de jogadores. As configurações de anúncios e o tratamento por terceiros devem ser considerados nas declarações de segurança de dados da loja.",
    "Information is processed to provide requested features, maintain preferences, protect security and improve the game, where permitted. Consent is used where required, including the optional choices described above; other legal bases may apply to service delivery, security and legal obligations. Google Play Games, AdMob, UMP, Firebase and Google Analytics may receive data for their respective purposes under their terms, settings and policies. These providers may process data outside the user's country. Zenith IT does not sell lists of players' personal data. Advertising settings and third-party processing must be considered in store data safety disclosures."
  ],
  [
    "Retenção, exclusão e segurança",
    "Retention, deletion and security",
    "Os dados locais permanecem no dispositivo enquanto necessários ao funcionamento e até serem removidos pelo usuário ou pelo aplicativo. A remoção dos dados do jogo nas configurações Android ou a desinstalação pode apagar o progresso local. O Google mantém dados de Play Games, publicidade e Analytics conforme as políticas e configurações aplicáveis; os prazos variam por serviço. Segundo a documentação do Firebase, Crashlytics mantém rastros de falhas, minidumps e identificadores associados por 90 dias antes de iniciar a remoção. Solicitações de exclusão dos dados sob responsabilidade da Zenith IT podem ser encaminhadas ao contato de privacidade. Para dados mantidos pelo Google, também estão disponíveis controles da conta Google e do Play Games. Aplicamos controles de elegibilidade, opções de privacidade e minimização no jogo; nenhuma medida garante segurança absoluta.",
    "Local data remains on the device as needed for gameplay until removed by the user or app. Clearing game data in Android settings or uninstalling may erase local progress. Google retains Play Games, advertising and Analytics data according to applicable policies and settings; retention varies by service. According to Firebase documentation, Crashlytics retains crash traces, minidumps and associated identifiers for 90 days before beginning removal. Requests to delete data for which Zenith IT is responsible may be sent to the privacy contact. Google Account and Play Games controls are also available for data held by Google. We use eligibility controls, privacy options and data minimization in the game; no measure guarantees absolute security."
  ],
  [
    "Direitos, contato e atualizações",
    "Rights, contact and updates",
    "Conforme a legislação aplicável, você ou seu responsável pode solicitar acesso, correção, exclusão, informação sobre compartilhamento, oposição, portabilidade, retirada de consentimento e outros direitos. Use o contato de privacidade abaixo, informando Grovewake e apenas as informações necessárias para responder à solicitação; nunca envie senhas. Podemos solicitar informações proporcionais para verificar a identidade ou representação do solicitante. Informações fornecidas em solicitações são usadas para responder, verificar direitos e cumprir obrigações legais, mantidas pelo tempo necessário a essas finalidades. Você também pode recorrer à autoridade de proteção de dados competente. Atualizações desta política serão publicadas nesta página.",
    "Depending on applicable law, you or your guardian may request access, correction, deletion, sharing information, objection, portability, consent withdrawal and other rights. Use the privacy contact below, mentioning Grovewake and only information necessary to address the request; never send passwords. We may request proportionate information to verify the requester's identity or authority. Information provided in requests is used to respond, verify rights and fulfill legal obligations, and retained as needed for those purposes. You may also contact the competent data protection authority. Updates to this policy will be published on this page."
  ]
] as const;
const providers = [
  ["Google", "https://policies.google.com/privacy"],
  ["Google AdMob", "https://support.google.com/admob/answer/6128543"],
  ["Firebase", "https://firebase.google.com/support/privacy"],
  ["Google Play Games", "https://support.google.com/googleplay/answer/9275812"],
  ["Google Analytics", "https://support.google.com/analytics/answer/7667196"],
  ["Google Account", "https://myaccount.google.com/data-and-privacy"]
] as const;

export const dynamic = "force-dynamic";

export default function GrovewakePrivacyPage() {
  // Only a dedicated, owner-confirmed public support address; never expose SMTP credentials.
  const configuredEmail = (process.env.GROVEWAKE_PRIVACY_EMAIL ?? "").trim();
  const privacyEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(configuredEmail) ? configuredEmail : null;
  return (
    <main className="min-h-screen bg-[#030712] text-slate-200">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-10 border-b border-white/10 pb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="Zenith IT" className="h-10 w-auto" />
            <span className="display-font font-semibold tracking-[0.22em] text-white">ZENITH IT</span>
          </Link>
          <p className="mt-10 text-sm uppercase tracking-[0.24em] text-blue-200">Grovewake</p>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white sm:text-5xl">Política de Privacidade / Privacy Policy</h1>
          <p className="mt-4 text-sm text-slate-400">01/12/2026 · Versão 1.0.3 / Version 1.0.3</p>
          {!privacyEmail && <p className="mt-4 text-amber-200">Contato de privacidade em configuração. Página ainda não pronta para submissão à loja. / Privacy contact being configured. Page not ready for store submission.</p>}
          <nav aria-label="Idioma / Language" className="mt-6 flex gap-5">
            <a href="#pt" className="text-blue-300 underline">Português</a>
            <a href="#en" className="text-blue-300 underline">English</a>
          </nav>
        </header>
        {(["pt","en"] as const).map((lang) => (
          <div key={lang} id={lang} lang={lang === "pt" ? "pt-BR" : "en"} className="mb-14 scroll-mt-8 space-y-8 text-base leading-8 text-slate-300">
            <h2 className="display-font text-3xl text-white">{lang === "pt" ? "Português" : "English"}</h2>
            {sections.map(([pt,en,p,e], i) => (
              <section key={pt}>
                <h3 className="display-font text-xl font-semibold text-white">{i+1}. {lang === "pt" ? pt : en}</h3>
                <p className="mt-3">{lang === "pt" ? p : e}</p>
              </section>
            ))}
            <section>
              <h3 className="display-font text-xl font-semibold text-white">{lang === "pt" ? "10. Políticas dos provedores" : "10. Provider policies"}</h3>
              <ul className="mt-3 space-y-2">{providers.map(([name,url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer" className="text-blue-300 underline">{name}</a></li>)}</ul>
              {privacyEmail && <div className="mt-5"><p>{lang === "pt" ? "Contato de privacidade da Zenith IT:" : "Zenith IT privacy contact:"}</p><a href={`mailto:${privacyEmail}?subject=Grovewake%20Privacy`} className="break-all text-blue-300 underline">{privacyEmail}</a></div>}
            </section>
          </div>
        ))}
        <footer className="mt-14 border-t border-white/10 pt-8 text-sm text-slate-400">
          <p>© 2026 Zenith IT</p><Link href="/terms" className="text-blue-300 underline">Termos / Terms</Link>
        </footer>
      </div>
    </main>
  );
}

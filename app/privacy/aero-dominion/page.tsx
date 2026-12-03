import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade / Privacy Policy | Aero Dominion",
  description: "Política de privacidade do Aero Dominion, da Zenith IT, em português e inglês.",
  alternates: { canonical: "https://zenith-it.vercel.app/privacy/aero-dominion" },
  robots: { index: false, follow: true }
};

const sections = [
  [
    "Responsável e escopo",
    "Controller and scope",
    "Aero Dominion (br.com.zenithit.aerodominion) é um jogo de combate aéreo para Android desenvolvido pela Zenith IT. Esta política descreve a versão inicial e os testes que a antecedem. O jogo principal funciona sem cadastro ou conta própria Zenith IT. Serviços de publicidade e consentimento dependem de conexão, região, configurações do dispositivo e escolhas de privacidade.",
    "Aero Dominion (br.com.zenithit.aerodominion) is an Android air combat game developed by Zenith IT. This policy describes the initial release and preceding tests. Core gameplay works without registration or a Zenith IT account. Advertising and consent services depend on connectivity, region, device settings and privacy choices."
  ],
  [
    "Dados no dispositivo",
    "On-device data",
    "O jogo armazena no dispositivo preferências de idioma, áudio, controles, qualidade gráfica e vibração, estado do tutorial, missões, pontuações, medalhas, moedas virtuais, aeronaves, melhorias e progresso. Esses dados não são enviados a um servidor próprio da Zenith IT para sincronização. Apagar os dados do aplicativo ou desinstalá-lo pode remover o progresso; não garantimos recuperação em nuvem. O jogo não exige nome, e-mail ou login para iniciar uma missão.",
    "The game stores language, audio, control, graphics and vibration preferences, tutorial state, missions, scores, medals, virtual coins, aircraft, upgrades and progress on the device. These data are not sent to a Zenith IT server for synchronization. Clearing app data or uninstalling may remove progress; cloud recovery is not guaranteed. The game does not require a name, email address or login to start a mission."
  ],
  [
    "Anúncios e dados tratados pelo Google",
    "Advertising and data processed by Google",
    "O aplicativo integra Google AdMob e User Messaging Platform (UMP). Banners podem ser exibidos nos menus e em telas de resultado quando houver espaço adequado; intersticiais podem ser exibidos nas transições após partidas. O SDK pode coletar e compartilhar endereço IP, localização aproximada derivada do IP, identificadores de dispositivo, publicidade ou instalação (e, quando aplicável, de conta), interações com o aplicativo e anúncios, informações de desempenho, diagnósticos e escolhas de consentimento. Essas informações são utilizadas para veiculação e medição de publicidade, análise, segurança, prevenção de fraude e cumprimento de requisitos de privacidade. A disponibilidade e o tipo de publicidade dependem das configurações e escolhas aplicáveis. A ausência de uma permissão específica não significa ausência de todos os identificadores técnicos.",
    "The app integrates Google AdMob and User Messaging Platform (UMP). Banners may appear in menus and result screens where suitable space exists; interstitial ads may appear at transitions after a match. The SDK may collect and share IP addresses, coarse location derived from IP, device, advertising or installation identifiers (and, where applicable, account identifiers), app and ad interactions, performance information, diagnostics and consent choices. This information is used for ad delivery and measurement, analytics, security, fraud prevention and privacy compliance. Ad availability and type depend on applicable settings and choices. Absence of a specific permission does not mean all technical identifiers are absent."
  ],
  [
    "Consentimento e controles de privacidade",
    "Consent and privacy controls",
    "Quando exigido, o UMP apresenta escolhas de consentimento, recusa e gerenciamento de opções. O aplicativo condiciona solicitações de anúncios à autorização indicada pelo SDK; a ausência de autorização não impede jogar. Quando o Google exigir um ponto de entrada para opções de privacidade, o botão Privacidade nas configurações permite revisar essas escolhas. Você também pode usar os controles de privacidade e publicidade do Android e da sua conta Google. Retirar consentimento não apaga automaticamente informações anteriormente tratadas.",
    "Where required, UMP presents choices to consent, decline and manage options. The app conditions ad requests on authorization reported by the SDK; lack of authorization does not prevent gameplay. When Google requires a privacy options entry point, the Privacy button in settings allows users to review these choices. You may also use Android and Google Account privacy and advertising controls. Withdrawing consent does not automatically delete previously processed information."
  ],
  [
    "Serviços ainda não ativados",
    "Services not yet enabled",
    "Na configuração inicial de teste interno planejada, Firebase Analytics, Crashlytics e Google Play Games permanecem desativados e sem configuração própria de serviço. Não há login, ranking online ou telemetria Firebase ativa nessa configuração. Anúncios premiados estão reservados para uma atualização posterior e não fazem parte da oferta inicial. Antes de ativar novos serviços ou alterar o tratamento de dados, a Zenith IT revisará esta política, as declarações da loja e as escolhas de privacidade aplicáveis.",
    "In the planned initial internal testing configuration, Firebase Analytics, Crashlytics and Google Play Games remain disabled and without app-specific service configuration. There is no login, online leaderboard or active Firebase telemetry in this configuration. Rewarded ads are reserved for a later update and are not part of the initial offering. Before enabling new services or changing data processing, Zenith IT will review this policy, store disclosures and applicable privacy choices."
  ],
  [
    "Crianças e adolescentes",
    "Children and teenagers",
    "Pais e responsáveis podem entrar em contato para esclarecer dúvidas ou exercer direitos de crianças e adolescentes. O público-alvo e a classificação do jogo devem observar as informações da loja e as regras aplicáveis. A disponibilização de publicidade e serviços a menores exige as salvaguardas legais e de plataforma pertinentes; esta política não substitui esses requisitos. Não solicitamos data de nascimento completa nem conta própria para jogar.",
    "Parents and guardians may contact us with questions or to exercise children's and teenagers' rights. The intended audience and game rating must follow the store information and applicable rules. Providing advertising and services to minors requires relevant legal and platform safeguards; this policy does not replace those requirements. We do not request a full birth date or a proprietary account to play."
  ],
  [
    "Finalidades, bases legais e compartilhamento",
    "Purposes, legal bases and sharing",
    "Tratamos dados locais para fornecer as funções do jogo e manter preferências e progresso. O consentimento é utilizado quando exigido; outras bases legais podem ser aplicáveis à execução do serviço, segurança e obrigações legais. O Google pode receber e tratar informações para as finalidades dos serviços de anúncios e consentimento, nos termos de suas políticas, inclusive fora do país do usuário. A Zenith IT não comercializa listas de dados pessoais dos jogadores. O compartilhamento relacionado à publicidade é descrito acima e nas políticas do Google.",
    "Local data is processed to provide gameplay features and maintain preferences and progress. Consent is used where required; other legal bases may apply to service delivery, security and legal obligations. Google may receive and process information for advertising and consent services under its policies, including outside the user's country. Zenith IT does not sell lists of players' personal data. Advertising-related sharing is described above and in Google's policies."
  ],
  [
    "Retenção, exclusão e segurança",
    "Retention, deletion and security",
    "Os dados locais permanecem no dispositivo enquanto necessários às funções do jogo e até serem removidos pelo usuário ou aplicativo. Você pode apagar dados nas configurações Android, o que pode excluir o progresso. O Google mantém dados de publicidade e consentimento segundo suas políticas, configurações e prazos aplicáveis. Solicitações relativas a dados sob responsabilidade da Zenith IT podem ser enviadas ao contato abaixo. Para informações mantidas pelo Google, também estão disponíveis os controles da conta Google. Utilizamos controles de acesso do sistema, minimização de dados e opções de privacidade; nenhuma medida garante segurança absoluta.",
    "Local data remains on the device as needed for gameplay until removed by the user or app. You can clear data in Android settings, which may erase progress. Google retains advertising and consent data according to its applicable policies, settings and retention periods. Requests concerning data for which Zenith IT is responsible may be sent to the contact below. Google Account controls are also available for information held by Google. We use operating system access controls, data minimization and privacy options; no measure guarantees absolute security."
  ],
  [
    "Direitos, contato e atualizações",
    "Rights, contact and updates",
    "Conforme a legislação aplicável, você ou seu responsável pode solicitar acesso, correção, exclusão, informações sobre compartilhamento, oposição, portabilidade, retirada de consentimento e outros direitos. Informe Aero Dominion no contato abaixo e forneça apenas os dados necessários; nunca envie senhas. Podemos solicitar informações proporcionais para verificar a identidade ou representação do solicitante. Dados fornecidos em solicitações são usados para responder, verificar direitos e cumprir obrigações legais, mantidos pelo tempo necessário a essas finalidades. Você pode recorrer à autoridade de proteção de dados competente. Atualizações serão publicadas nesta página.",
    "Depending on applicable law, you or your guardian may request access, correction, deletion, sharing information, objection, portability, withdrawal of consent and other rights. Mention Aero Dominion when contacting us below and provide only necessary information; never send passwords. We may request proportionate information to verify identity or authority. Information supplied in requests is used to respond, verify rights and comply with legal obligations, and retained as needed for these purposes. You may contact the competent data protection authority. Updates will be published on this page."
  ]
] as const;
const providers = [
  [
    "Google",
    "https://policies.google.com/privacy"
  ],
  [
    "Google AdMob",
    "https://support.google.com/admob/answer/6128543"
  ],
  [
    "Google — publicidade / advertising",
    "https://policies.google.com/technologies/ads"
  ],
  [
    "Google Account",
    "https://myaccount.google.com/data-and-privacy"
  ]
] as const;

const privacyEmail = "contato.zenith.it@gmail.com"; // Public support/privacy address confirmed by owner on 01/12/2026.

export default function AeroDominionPrivacyPage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-200">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-10 border-b border-white/10 pb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="Zenith IT" className="h-10 w-auto" />
            <span className="display-font font-semibold tracking-[0.22em] text-white">ZENITH IT</span>
          </Link>
          <p className="mt-10 text-sm uppercase tracking-[0.24em] text-blue-200">Aero Dominion</p>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white sm:text-5xl">Política de Privacidade / Privacy Policy</h1>
          <p className="mt-4 text-sm text-slate-400">03/12/2026 · Política inicial / Initial policy</p>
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
              <div className="mt-5"><p>{lang === "pt" ? "Contato de privacidade da Zenith IT:" : "Zenith IT privacy contact:"}</p><a href={`mailto:${privacyEmail}?subject=Aero%20Dominion%20Privacy`} className="break-all text-blue-300 underline">{privacyEmail}</a></div>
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

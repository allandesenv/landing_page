import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade / Privacy Policy | AEGIS — Last Frontier",
  description: "Política de privacidade do AEGIS — Last Frontier, da Zenith IT, em português e inglês.",
  alternates: { canonical: "https://zenith-it.vercel.app/privacy/aegis" },
  robots: { index: false, follow: true }
};

const sections = [
  [
    "Responsável e escopo",
    "Controller and scope",
    "AEGIS — Last Frontier (br.com.zenithit.aegis) é um jogo de ação e defesa em 3D para Android desenvolvido pela Zenith IT. Esta política abrange a versão 1.0.0 e a versão 1.0.1, incluindo testes. A telemetria Firebase descrita abaixo aplica-se a partir da versão 1.0.1. O jogo principal funciona sem cadastro ou conta própria Zenith IT. Serviços de publicidade e consentimento dependem de conexão, região, configurações do dispositivo e escolhas de privacidade.",
    "AEGIS — Last Frontier (br.com.zenithit.aegis) is an Android 3D action and defense game developed by Zenith IT. This policy covers versions 1.0.0 and 1.0.1, including testing. Firebase telemetry described below applies starting with version 1.0.1. Core gameplay works without registration or a Zenith IT account. Advertising and consent services depend on connectivity, region, device settings and privacy choices."
  ],
  [
    "Dados no dispositivo",
    "On-device data",
    "O jogo armazena no dispositivo preferências de idioma, áudio e vibração, estado do tutorial, missões, melhores pontuações, vitórias e progresso, além da associação local ao identificador do jogador autenticado. Esses dados não são enviados a um servidor próprio da Zenith IT para sincronização. Apagar os dados do aplicativo ou desinstalá-lo pode remover o progresso; não garantimos recuperação em nuvem. O jogo não exige nome, e-mail ou login para iniciar uma missão.",
    "The game stores language, audio and vibration preferences, tutorial state, missions, best scores, victories and progress, as well as the local association with the authenticated player identifier on the device. These data are not sent to a Zenith IT server for synchronization. Clearing app data or uninstalling may remove progress; cloud recovery is not guaranteed. The game does not require a name, email address or login to start a mission."
  ],
  [
    "Anúncios e dados tratados pelo Google",
    "Advertising and data processed by Google",
    "O aplicativo integra Google AdMob e User Messaging Platform (UMP). Banners podem ser exibidos nos menus inicial, hangar e configurações, quando houver espaço adequado; intersticiais podem ser exibidos nas transições após missões concluídas, sujeitos a limites de frequência. O SDK pode coletar e compartilhar endereço IP, localização aproximada derivada do IP, identificadores de dispositivo, publicidade ou instalação (e, quando aplicável, de conta), interações com o aplicativo e anúncios, informações de desempenho, diagnósticos e escolhas de consentimento. Essas informações são utilizadas para veiculação e medição de publicidade, análise, segurança, prevenção de fraude e cumprimento de requisitos de privacidade. A disponibilidade e o tipo de publicidade dependem das configurações e escolhas aplicáveis. A ausência de uma permissão específica não significa ausência de todos os identificadores técnicos.",
    "The app integrates Google AdMob and User Messaging Platform (UMP). Banners may appear on the home, hangar and settings screens where suitable space exists; interstitial ads may appear at transitions after completed missions, subject to frequency limits. The SDK may collect and share IP addresses, coarse location derived from IP, device, advertising or installation identifiers (and, where applicable, account identifiers), app and ad interactions, performance information, diagnostics and consent choices. This information is used for ad delivery and measurement, analytics, security, fraud prevention and privacy compliance. Ad availability and type depend on applicable settings and choices. Absence of a specific permission does not mean all technical identifiers are absent."
  ],
  [
    "Consentimento e controles de privacidade",
    "Consent and privacy controls",
    "Quando exigido, o UMP apresenta escolhas de consentimento, recusa e gerenciamento de opções. O aplicativo condiciona solicitações de anúncios à autorização indicada pelo SDK; a ausência de autorização não impede jogar. Quando o Google exigir um ponto de entrada para opções de privacidade, o botão Privacidade nas configurações permite revisar essas escolhas. Você também pode usar os controles de privacidade e publicidade do Android e da sua conta Google. Retirar consentimento não apaga automaticamente informações anteriormente tratadas.",
    "Where required, UMP presents choices to consent, decline and manage options. The app conditions ad requests on authorization reported by the SDK; lack of authorization does not prevent gameplay. When Google requires a privacy options entry point, the Privacy button in settings allows users to review these choices. You may also use Android and Google Account privacy and advertising controls. Withdrawing consent does not automatically delete previously processed information."
  ],
  [
    "Google Play Games e outros serviços",
    "Google Play Games and other services",
    "O jogo integra Google Play Games para autenticação opcional, ranking e conquistas. A autenticação pode ser tentada automaticamente conforme as configurações Google e do dispositivo. O SDK pode tratar identificador, nome de exibição, avatar, interações, dados de análise e diagnóstico. Quando conectado, o jogo associa pontuações e conquistas elegíveis ao identificador autenticado e consulta esses registros. Pontuações e conquistas podem ser armazenadas pelo Google e exibidas conforme a visibilidade do perfil e as regras do serviço. Não criamos conta própria, não solicitamos senha Google e não oferecemos backup integral do save em nuvem. O núcleo do jogo funciona offline. Anúncios premiados e compras com dinheiro real não estão habilitados. Recursos conectados dependem de rede e autorização do Google.",
    "The game integrates Google Play Games for optional authentication, leaderboards and achievements. Authentication may be attempted automatically according to Google and device settings. The SDK may process player identifiers, display names, avatars, interactions, analytics and diagnostics. When connected, the game associates eligible scores and achievements with the authenticated identifier and reads those records. Scores and achievements may be stored by Google and displayed according to profile visibility and service rules. We do not create proprietary accounts, request Google passwords or provide full cloud save backups. Core gameplay works offline. Rewarded ads and real-money purchases are not enabled. Connected features depend on network availability and Google authorization."
  ],
  [
    "Métricas e diagnósticos (Firebase)",
    "Metrics and diagnostics (Firebase)",
    "A partir da versão 1.0.1, integramos Firebase Analytics e Firebase Crashlytics do Google para entender o uso do jogo, melhorar missões e interfaces e investigar falhas e estabilidade. A coleta de métricas e relatórios de falhas é configurada inicialmente como desativada e pode ser autorizada ou recusada na primeira escolha; você pode alterá-la em Configurações, Métricas e falhas, sem impedir o gameplay. Essa escolha é independente das opções de publicidade do UMP. Quando autorizada, a telemetria pode incluir sessões, interações com tutorial, missões, resultados, tentativas, progresso, autenticação Play Games (resultado, sem identificador de conta enviado pelo código de telemetria), impressões de anúncios, relatórios de falhas e exceções, registros técnicos, características do dispositivo e aplicativo, identificadores técnicos de instalação ou sessão e informações de rede ou localização aproximada derivada do IP. Os SDKs também podem tratar informações técnicas necessárias à inicialização e ao funcionamento do serviço. O código de telemetria do jogo não envia intencionalmente nome, e-mail, identificador de conta Google ou conteúdo integral do save como parâmetros personalizados. Os dados podem ser processados pelo Google, inclusive em outros países, para análise, diagnóstico e operação dos serviços. A coleta de identificador de publicidade pelo Analytics e as permissões de consentimento para armazenamento publicitário, dados publicitários do usuário e personalização são configuradas como desativadas nesta integração; as escolhas e os tratamentos próprios de AdMob e Play Games permanecem distintos. A vinculação de serviços Google permite relatórios agregados de uso e desempenho comercial, conforme suas configurações. Desativar métricas impede novos eventos personalizados do jogo; os SDKs podem conservar relatórios pendentes localmente e enviá-los quando a coleta voltar a ser autorizada. Retirar consentimento não elimina automaticamente dados já transmitidos. Para solicitar exclusão de dados sob nossa responsabilidade, utilize o contato desta página.",
    "Starting with version 1.0.1, we integrate Google's Firebase Analytics and Firebase Crashlytics to understand game usage, improve missions and interfaces, and investigate errors and stability. Metrics and crash reporting are initially configured off and may be accepted or declined on the first choice; you can change this in Settings, Metrics & crashes, without blocking gameplay. This choice is independent of UMP advertising choices. When authorized, telemetry may include sessions, tutorial interactions, missions, results, attempts, progression, Play Games authentication outcome (without an account identifier sent by game telemetry code), ad impressions, crash and exception reports, technical logs, device and app characteristics, technical installation or session identifiers, and network information or coarse location derived from IP. SDKs may also process technical information necessary to initialize and operate the service. Game telemetry code does not intentionally send names, email addresses, Google account identifiers or complete save contents as custom parameters. Google may process data, including in other countries, for analytics, diagnostics and service operation. Analytics advertising identifier collection and consent permissions for ad storage, ad user data and ad personalization are configured off in this integration; AdMob and Play Games have separate choices and processing. Linked Google services enable aggregate usage and commercial performance reporting according to their settings. Turning metrics off prevents new custom game events; SDKs may retain pending reports locally and upload them when collection is authorized again. Withdrawal does not automatically erase previously transmitted data. Use the contact on this page to request deletion of data under our control."
  ],
  [
    "Crianças e adolescentes",
    "Children and teenagers",
    "Pais e responsáveis podem entrar em contato para esclarecer dúvidas ou exercer direitos de crianças e adolescentes. A classificação indicativa, o público-alvo e a disponibilidade por região seguem as informações da loja e as regras aplicáveis. A disponibilização de publicidade e serviços a menores exige as salvaguardas legais e de plataforma pertinentes; esta política não substitui esses requisitos. Não solicitamos data de nascimento completa nem conta própria para jogar.",
    "Parents and guardians may contact us with questions or to exercise children's and teenagers' rights. Content ratings, intended audience and regional availability follow store information and applicable rules. Providing advertising and services to minors requires relevant legal and platform safeguards; this policy does not replace those requirements. We do not request a full birth date or a proprietary account to play."
  ],
  [
    "Finalidades, bases legais e compartilhamento",
    "Purposes, legal bases and sharing",
    "Tratamos dados locais para fornecer as funções do jogo e manter preferências e progresso. O consentimento é utilizado quando exigido; outras bases legais podem ser aplicáveis à execução do serviço, segurança e obrigações legais. O Google pode receber e tratar informações para publicidade, consentimento, autenticação, ranking, conquistas, análise, diagnóstico e segurança dos serviços, inclusive fora do país do usuário. Os dados de identidade e progresso do Play Games utilizados pelo jogo destinam-se às funções conectadas, não ao envio de pontuações para publicidade. Os SDKs de anúncios e Play Games protegem os dados transmitidos pelos seus serviços com conexões criptografadas. A Zenith IT não comercializa listas de dados pessoais dos jogadores. O compartilhamento relacionado à publicidade é descrito acima e nas políticas do Google.",
    "Local data is processed to provide gameplay features and maintain preferences and progress. Consent is used where required; other legal bases may apply to service delivery, security and legal obligations. Google may receive and process information for advertising, consent, authentication, leaderboards, achievements, analytics, diagnostics and service security, including outside the user's country. Play Games identity and progress data used by the game serve connected features, not score submissions for advertising. Advertising and Play Games SDKs protect data transmitted through their services using encrypted connections. Zenith IT does not sell lists of players' personal data. Advertising-related sharing is described above and in Google's policies."
  ],
  [
    "Retenção, exclusão e segurança",
    "Retention, deletion and security",
    "Os dados locais permanecem no dispositivo enquanto necessários às funções do jogo e até serem removidos pelo usuário ou aplicativo. Você pode apagar dados nas configurações Android, o que pode excluir o progresso. Dados de publicidade, consentimento, Play Games e Firebase seguem as políticas, configurações e prazos aplicáveis dos serviços. A retenção configurável de dados de eventos e usuários do Analytics é definida em 14 meses; relatórios agregados e outros dados podem ter prazos diferentes. A Zenith IT não estabelece um prazo único para todos os dados retidos pelo Google. Solicitações relativas a dados sob responsabilidade da Zenith IT podem ser enviadas ao contato abaixo. Para informações mantidas pelo Google, também estão disponíveis os controles da conta Google. Utilizamos controles de acesso do sistema, minimização de dados e opções de privacidade; nenhuma medida garante segurança absoluta.",
    "Local data remains on the device as needed for gameplay until removed by the user or app. You can clear data in Android settings, which may erase progress. Advertising, consent, Play Games and Firebase data follow applicable service policies, settings and retention periods. Configurable Analytics event and user data retention is set to 14 months; aggregate reports and other data may have different retention periods. Zenith IT does not set one retention period for all data held by Google. Requests concerning data for which Zenith IT is responsible may be sent to the contact below. Google Account controls are also available for information held by Google. We use operating system access controls, data minimization and privacy options; no measure guarantees absolute security."
  ],
  [
    "Direitos, contato e atualizações",
    "Rights, contact and updates",
    "Conforme a legislação aplicável, você ou seu responsável pode solicitar acesso, correção, exclusão, informações sobre compartilhamento, oposição, portabilidade, retirada de consentimento e outros direitos. Informe AEGIS — Last Frontier no contato abaixo e forneça apenas os dados necessários; nunca envie senhas. Podemos solicitar informações proporcionais para verificar a identidade ou representação do solicitante. Dados fornecidos em solicitações são usados para responder, verificar direitos e cumprir obrigações legais, mantidos pelo tempo necessário a essas finalidades. Você pode recorrer à autoridade de proteção de dados competente. Atualizações serão publicadas nesta página.",
    "Depending on applicable law, you or your guardian may request access, correction, deletion, sharing information, objection, portability, withdrawal of consent and other rights. Mention AEGIS — Last Frontier when contacting us below and provide only necessary information; never send passwords. We may request proportionate information to verify identity or authority. Information supplied in requests is used to respond, verify rights and comply with legal obligations, and retained as needed for these purposes. You may contact the competent data protection authority. Updates will be published on this page."
  ]
] as const;
const providers = [
  ["Firebase — privacidade / privacy", "https://firebase.google.com/support/privacy"],
  ["Firebase — dados Android / Android data disclosure", "https://firebase.google.com/docs/android/play-data-disclosure"],
  ["Google Play Games — dados / data", "https://developer.android.com/games/pgs/data-collection"],
  ["Google Play Games — exclusão / deletion", "https://support.google.com/googleplay/answer/9130646"],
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

export default function AegisPrivacyPage() {
  return (
    <main className="min-h-screen bg-[#030712] text-slate-200">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-10 border-b border-white/10 pb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="Zenith IT" className="h-10 w-auto" />
            <span className="display-font font-semibold tracking-[0.22em] text-white">ZENITH IT</span>
          </Link>
          <p className="mt-10 text-sm uppercase tracking-[0.24em] text-blue-200">AEGIS — Last Frontier</p>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white sm:text-5xl">Política de Privacidade / Privacy Policy</h1>
          <p className="mt-4 text-sm text-slate-400">12/12/2026 · Versões 1.0.0–1.0.1 / Versions 1.0.0–1.0.1</p>
          <nav aria-label="Idioma / Language" className="mt-6 flex flex-wrap gap-5">
            <a href="#pt" className="text-blue-300 underline">Português</a>
            <a href="#en" className="text-blue-300 underline">English</a>
            <a href="#exclusao-de-dados" className="text-blue-300 underline">Exclusão de dados / Data deletion</a>
          </nav>
        </header>
        <section id="exclusao-de-dados" className="mb-12 scroll-mt-8 rounded-2xl border border-white/15 bg-white/[0.035] p-5 sm:p-6">
          <h2 className="display-font text-2xl font-semibold text-white">Exclusão de dados / Data deletion</h2>
          <div lang="pt-BR" className="mt-4 space-y-3 leading-8">
            <p>Para solicitar a exclusão de dados do AEGIS — Last Frontier sob responsabilidade da Zenith IT, envie um e-mail para <a className="text-blue-300 underline" href={`mailto:${privacyEmail}?subject=AEGIS%20Last%20Frontier%20-%20Exclusao%20de%20dados`}>{privacyEmail}</a> com o assunto AEGIS — Last Frontier - Exclusão de dados. Identifique os dados que deseja excluir e forneça apenas informações necessárias à solicitação. Nunca envie senhas. Responderemos indicando as providências possíveis. Informações da solicitação podem ser mantidas pelo tempo necessário à resposta, cumprimento de obrigações legais, segurança ou resolução de disputas, quando aplicável.</p>
            <p>Dados locais (preferências, progresso e associação ao jogador): no Android, abra Configurações, Apps, AEGIS — Last Frontier, Armazenamento e escolha Limpar dados. Isso pode apagar definitivamente o progresso local. Antes de jogar novamente, revise as configurações de login automático do Play Games para evitar novos envios indesejados.</p>
            <p>Dados online (pontuações e conquistas): acesse os <a className="text-blue-300 underline" href="https://play.google.com/games/profile">controles do perfil Play Games</a> e siga as <a className="text-blue-300 underline" href="https://support.google.com/googleplay/answer/9130646?hl=pt-BR">instruções do Google para excluir dados de um jogo</a>, selecionando AEGIS — Last Frontier quando disponível. A exclusão local não apaga automaticamente dados mantidos pelo Google. Para dados de publicidade, consulte também os <a className="text-blue-300 underline" href="https://myaccount.google.com/data-and-privacy">controles de privacidade da conta Google</a>. O Google define a retenção dos dados sob sua responsabilidade.</p>
          </div>
          <div lang="en" className="mt-6 space-y-3 border-t border-white/10 pt-5 leading-8">
            <p>To request deletion of AEGIS — Last Frontier data controlled by Zenith IT, email <a className="text-blue-300 underline" href={`mailto:${privacyEmail}?subject=AEGIS%20Last%20Frontier%20-%20Data%20deletion`}>{privacyEmail}</a> with the subject AEGIS — Last Frontier - Data deletion. Identify the data to delete and provide only information needed for the request. Never send passwords. We will respond with available actions. Request information may be retained as needed to respond, comply with legal obligations, ensure security or resolve disputes where applicable.</p>
            <p>Local data (preferences, progress and player association): open Android Settings, Apps, AEGIS — Last Frontier, Storage and select Clear data. This may permanently erase local progress. Before playing again, review Play Games automatic sign-in settings to avoid unwanted new submissions.</p>
            <p>Online data (scores and achievements): visit your <a className="text-blue-300 underline" href="https://play.google.com/games/profile">Play Games profile controls</a> and follow <a className="text-blue-300 underline" href="https://support.google.com/googleplay/answer/9130646?hl=en">Google&apos;s individual game data deletion instructions</a>, selecting AEGIS — Last Frontier when available. Clearing local data does not automatically erase data held by Google. For advertising data, also consult <a className="text-blue-300 underline" href="https://myaccount.google.com/data-and-privacy">Google Account privacy controls</a>. Google determines retention for data it controls.</p>
          </div>
        </section>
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
              <h3 className="display-font text-xl font-semibold text-white">{lang === "pt" ? "11. Políticas dos provedores" : "11. Provider policies"}</h3>
              <ul className="mt-3 space-y-2">{providers.map(([name,url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer" className="text-blue-300 underline">{name}</a></li>)}</ul>
              <div className="mt-5"><p>{lang === "pt" ? "Contato de privacidade da Zenith IT:" : "Zenith IT privacy contact:"}</p><a href={`mailto:${privacyEmail}?subject=AEGIS%20Last%20Frontier%20Privacy`} className="break-all text-blue-300 underline">{privacyEmail}</a></div>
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

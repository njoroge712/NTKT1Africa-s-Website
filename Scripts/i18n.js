// English / French switch. English lives in the HTML; French is below, matched by CSS selector
// (one entry per element the selector finds, in page order). The phone mockup stays in English.
(function(){
  var src2='<a href="https://nairametrics.com/2026/06/01/opay-hits-45-million-users-expands-merchant-network-to-over-1-million-nationwide/" target="_blank" rel="noopener">OPay hits 45 million users, expands merchant network to over 1 million nationwide</a>';
  var FR=[
    ['.skip','Aller au contenu'],
    ['#nav a',['Accueil','Problème','Solution','Prototype','Équipe','Parcours E-Lab','FAQ','Contact']],
    ['.hero h1','Envoyez de l’argent à l’international <span>sans stress, sans déplacement et sans souci.</span>'],
    ['.mission','<strong>Notre mission</strong>Chez NTKT, nous voulons renforcer les ponts financiers qui relient les familles et les entreprises africaines, pour que chaque paiement transfrontalier soit sûr, instantané et accessible à tous les Nigérians.'],
    ['.hero-actions .btn',['Essayer le prototype','Devenir partenaire']],
    ['#calc-t','Ce que coûtent les paiements transfrontaliers à une PME'],
    ['.calc .hint','Faites glisser le curseur jusqu’au montant que votre entreprise envoie à l’étranger chaque année. La fourchette actuelle vient de l’étude Duplo de 2025 ;<sup><a href="#src-1">[1]</a></sup> celle de 2030 est notre objectif.'],
    ['.calc label span','Envoyé à l’étranger par an'],
    ['.scale span',['10 k$','250 k$','500 k$']],
    ['.calc .row small span',['Aujourd’hui (5–10 %)','Objectif 2030 (0,7–2 %)']],
    ['.stats b',['45 M+','5–10 %','0,7–2 %','4']],
    ['.stats span',[
      'personnes utilisent déjà OPay, le type d’application dans laquelle nous intégrerions le service<sup><a href="#src-2">[2]</a></sup>',
      'perdus aujourd’hui sur l’argent que les PME envoient à l’étranger<sup><a href="#src-1">[1]</a></sup>',
      'notre objectif 2030 pour le même paiement',
      'pays dans le prototype : Togo, Bénin, Kenya et Tanzanie']],
    ['#prob-t','Le problème'],
    ['.problem p',[
      'Une étude menée par Duplo en 2025<sup><a href="#src-1">[1]</a></sup> montre que les PME nigérianes perdent entre 5 000 $ et 10 000 $ pour chaque tranche de 100 000 $ envoyée à l’étranger en un an. Les trajets jusqu’à la banque pour chaque virement, et le temps passé loin de l’entreprise, s’ajoutent à ces pertes.',
      'D’ici 2030, nous voulons ramener cette perte à 700 $–2 000 $ pour chaque tranche de 100 000 $ envoyée, grâce à une intégration régionale plus poussée et à l’amélioration des infrastructures financières numériques du Nigeria. Les PME, et toute personne qui envoie de l’argent hors du Nigeria, devraient pouvoir le faire depuis leur téléphone, sans passer par la banque.']],
    ['#pie-t','Ce que coûte l’envoi de 100 000 $ par an'],
    ['.legend li > span',[
      '<b>Montant envoyé</b> · 100 000 $ <em>(90,9 %)</em><small>L’argent qui traverse réellement la frontière</small>',
      '<b>Perte, estimation basse</b> · 5 000 $ <em>(4,5 %)</em><small>5 % du montant envoyé</small>',
      '<b>Perte, estimation haute</b> · jusqu’à 5 000 $ de plus <em>(4,5 %)</em><small>Jusqu’à 10 % du montant envoyé au total</small>']],
    ['.chart .note','Envoyer 100 000 $ à l’étranger en un an coûte au total entre 105 000 $ et 110 000 $ à une PME. L’étude Duplo de 2025 évalue la perte entre 5 000 $ et 10 000 $ pour chaque tranche de 100 000 $ envoyée.<sup><a href="#src-1">[1]</a></sup>'],
    ['#sol-t','Notre solution : les paiements transfrontaliers dans OPay'],
    ['.solution-text p',[
      'Nous proposons un partenariat avec une fintech nigériane établie comme OPay, qui se concentre aujourd’hui sur les paiements au Nigeria. Ce partenariat permettrait à la plateforme d’accueillir les transactions transfrontalières à côté des transactions locales de confiance que les gens effectuent déjà.',
      '<strong>Où en sommes-nous :</strong> NTKT n’a aucun partenariat ni accord avec OPay. C’est le modèle que nous comptons présenter à des fintechs comme OPay.',
      'Dans ce modèle, NTKT construirait tout ce qu’exigent les transactions internationales, et le partenaire hébergerait la fonctionnalité pour ses utilisateurs. OPay déclare plus de 45 millions d’utilisateurs particuliers et plus d’un million de commerçants et d’entreprises au Nigeria.<sup><a href="#src-2">[2]</a></sup> Toute personne disposant d’un compte actif pourrait envoyer de l’argent à l’étranger depuis son entreprise ou son domicile, sans installer de nouvelle application.']],
    ['.split > div',[
      '<h3>NTKT construirait</h3><p>Tout le nécessaire pour envoyer et recevoir des paiements internationaux en toute sécurité.</p>',
      '<h3>Le partenaire hébergerait</h3><p>La fonctionnalité finale, dans l’application à laquelle ses utilisateurs font déjà confiance.</p>']],
    ['.feats li',[
      '<h3>Pas de nouvelle application</h3><p>Les utilisateurs restent dans l’application qu’ils utilisent déjà.</p>',
      '<h3>Une portée dès le premier jour</h3><p>Un partenaire comme OPay sert déjà plus de 45 millions d’utilisateurs et plus d’un million d’entreprises.</p>',
      '<h3>Local et international réunis</h3><p>Virements locaux de confiance et paiements transfrontaliers au même endroit.</p>',
      '<h3>Plus de trajets à la banque</h3><p>Payez depuis votre téléphone, à la maison ou au travail, et gardez votre temps pour votre entreprise.</p>',
      '<h3>Un coût plus bas</h3><p>Notre objectif pour 2030 : 700 $ à 2 000 $ perdus pour chaque tranche de 100 000 $ envoyée, contre 5 000 $ à 10 000 $ aujourd’hui.</p>',
      '<h3>Sûr et instantané</h3><p>Chaque paiement est conçu pour être sécurisé et arriver sans délai.</p>']],
    ['#how-t','Comment ça marche'],
    ['.how li',[
      '<b>1</b><h4>Saisissez un montant</h4><p>Ouvrez Send Abroad dans l’application et indiquez combien vous voulez envoyer, en nairas.</p>',
      '<b>2</b><h4>Choisissez un pays</h4><p>Indiquez où va l’argent et voyez exactement ce que le destinataire recevra dans sa devise.</p>',
      '<b>3</b><h4>Confirmez avec votre code PIN</h4><p>Validez avec le code PIN que vous utilisez déjà. L’argent arrive sans passage à la banque.</p>']],
    ['#proto-t','Voyez-le en action'],
    ['#prototype .lead','Un concept cliquable de ce à quoi la fonctionnalité pourrait ressembler dans l’application OPay. Connectez-vous avec le compte test prérempli, ouvrez Send Abroad, choisissez un pays et envoyez. La maquette de l’application est en anglais.'],
    ['#protoReset','↺ Recommencer la démo'],
    ['.proto-points li',[
      '<h3>Dans l’application qu’ils utilisent déjà</h3><p>Send Abroad se trouve à côté de Airtime, Data et TV sur l’écran d’accueil d’OPay. OPay est en haut à gauche et NTKT en haut à droite.</p>',
      '<h3>Voir ce qui sera reçu avant de payer</h3><p>Saisissez un montant en nairas, choisissez le Togo, la Tanzanie, le Kenya ou le Bénin, et le montant en devise locale s’affiche aussitôt.</p>',
      '<h3>Confirmé avec le code PIN OPay</h3><p>Le paiement n’est effectué qu’après la saisie du code PIN OPay de l’utilisateur.</p>']],
    ['#prototype .note',[
      '<strong>Maquette conceptuelle uniquement.</strong> NTKT n’est ni affilié à OPay, ni soutenu par OPay, ni partenaire d’OPay. Le nom et le logo OPay appartiennent à leur propriétaire et ne servent ici qu’à illustrer l’idée.',
      'Les taux de change se chargent en direct lorsque c’est possible. Sinon, le prototype utilise des taux indicatifs (1 NGN ≈ 0,0945 KES, 0,405 XOF, 1,85 TZS). Les frais affichés correspondent à notre objectif 2030 de 2 % au maximum, à comparer aux 5–10 % actuels. Compte test : 0801 234 5678, mot de passe test1234, n’importe quel code PIN à 4 chiffres.']],
    ['#team-t','Rencontrez l’équipe'],
    ['#team .lead','Cinq personnes, quatre pays, une même mission. Nos pays d’origine nous donnent notre nom : choisissez une lettre pour voir qui vient d’où.'],
    ['.ltr-c',['Nigeria','Tanzanie','Kenya','Togo']],
    ['.t-role',['Chef d’équipe','Responsable marketing','Partenariats','Responsable communication','Designer']],
    ['.t-ctry',['<b>K</b>Kenya','<b>N</b>Nigeria','<b>N</b>Nigeria','<b>T</b>Togo','<b>T</b>Tanzanie']],
    ['#team .tbio',[
      'Je fais avancer NTKT : je fixe le cap, je rassemble nos idées et je pousse l’équipe à innover.',
      'Je raconte l’histoire de NTKT et je rallie les gens à nos objectifs. La politique, l’art et le football me passionnent.',
      'Je tisse les relations dont NTKT a besoin pour grandir, et j’apporte de l’énergie partout. Fan de football et de musique.',
      'Je façonne la manière dont NTKT parle au monde, avec la créativité au cœur. J’adore chanter et danser.',
      'Je crée l’identité visuelle de NTKT, du graphisme au marketing. Je dessine au crayon graphite de façon professionnelle et j’adore l’animation et les langues.']],
    ['#team .tfun',[
      '<span>Anecdote</span>Je joue à Call of Duty Mobile, et je suis bien plus drôle que mon air ne le laisse croire.','<span>Anecdote</span>Je parle cinq langues, et je suis plus sympathique que mon air sérieux ne le laisse paraître.','<span>Anecdote</span>J’écoute 6 à 8 heures de musique par jour.','<span>Anecdote</span>J’aime rencontrer de nouvelles personnes et je ne cesse jamais d’apprendre.','<span>Anecdote</span>Je regarde beaucoup d’animés, mais je ne retiens jamais que deux noms de personnages.']],
    ['#team .brings li',['Leadership','Innovation','Coopération','Soutien','Énergie','Positivité','Créativité','Design graphique','Marketing']],
    ['.more',['À propos de John','À propos d’Olusomo','À propos d’Oluwalonimi','À propos d’Essi Bénédicte','À propos d’Innocent']],
    ['#journey-t','Notre parcours E-Lab'],
    ['#journey .lead','Cinq défis, de notre présentation au lancement de notre mission. Appuyez sur lecture pour regarder chaque vidéo. Faites glisser, balayez ou utilisez les flèches pour passer d’un défi à l’autre.'],
    ['.slide .tag',['Notre premier défi','Notre deuxième défi','Notre troisième défi','Notre quatrième défi','Réflexion','Notre cinquième défi']],
    ['.slide h3',['Nous présenter','Découvrir l’Afrique','Help Lab','Hunt for Treasure','Notre réflexion sur Hunt for Treasure','Lancer notre mission']],
    ['.slide > p',[
      'Nous commençons notre parcours en racontant qui nous sommes, ce que chacun apporte à l’équipe et pourquoi nous avons rejoint l’E-Lab.',
      'Nous racontons l’histoire de Togoville, au Togo, où un sifflet sacré marque le début du troc, et ce qu’elle montre de la manière dont l’Afrique a toujours relié les gens par l’échange.',
      'En collaboration avec KORALAB, nous avons eu un réel impact dans notre communauté en sensibilisant des élèves de 6e année de la Silver Bells International School à l’usage des réseaux sociaux.',
      'Nous avons interviewé Isaiah, CTO de la start-up nigériane Roleplay, pour comprendre les défis de l’infrastructure financière numérique au Nigeria.',
      'Nous revenons sur ce qu’Isaiah nous a partagé et sur la manière dont cela a façonné notre réflexion sur l’infrastructure financière numérique.',
      'Nous présentons notre mission, notre idée d’entreprise et notre solution, ainsi que l’impact que nous voulons avoir au Nigeria.']],
    ['.play','<span class="tri" aria-hidden="true"></span>Lire la vidéo'],
    ['.yt','Voir sur YouTube'],
    ['#faq-t','Les questions qu’on nous pose'],
    ['.faq-head .lead','Vous ne trouvez pas votre réponse ? <a href="#contact">Contactez-nous</a> et nous vous répondrons.'],
    ['.faq details',[
      '<summary>NTKT est-il opérationnel ? Puis-je envoyer de l’argent dès aujourd’hui ?</summary><p>Pas encore. NTKT 1Africa est un projet étudiant de l’E-Lab de l’African Leadership University. Le prototype présenté ici est un concept, et aucun argent réel n’y transite.</p>',
      '<summary>Êtes-vous partenaires d’OPay ?</summary><p>Non. OPay est le type de partenaire avec lequel nous voulons travailler, car de très nombreux Nigérians font déjà confiance à son application. Nous n’avons aucun accord avec OPay, et OPay n’a pas soutenu ce projet.</p>',
      '<summary>En quoi sera-t-il moins cher que d’aller à la banque ?</summary><p>Envoyer depuis un téléphone supprime le trajet jusqu’à la banque et le temps passé loin du travail. Une intégration régionale plus poussée et de meilleures infrastructures financières numériques devraient aussi réduire le coût de chaque virement. Notre objectif est une perte de 700 $ à 2 000 $ pour chaque tranche de 100 000 $ envoyée d’ici 2030, contre 5 000 $ à 10 000 $ aujourd’hui.</p>',
      '<summary>Quels pays seront couverts ?</summary><p>Le prototype présente le Togo, le Bénin, le Kenya et la Tanzanie. Nous commencerions par quelques pays africains et en ajouterions d’autres au fil de notre croissance.</p>',
      '<summary>Comment l’argent des utilisateurs serait-il protégé ?</summary><p>Un lancement nécessiterait l’approbation de la Banque centrale du Nigeria (CBN) et respecterait ses règles sur les paiements transfrontaliers et la vérification d’identité (KYC). Chaque paiement serait confirmé avec le code PIN de l’utilisateur, comme dans le prototype.</p>']],
    ['#cta-t','Construisez-le avec nous'],
    ['#contact .lead','Vous êtes une fintech, un investisseur, un mentor ou une PME qui envoie de l’argent à l’étranger ? Nous serions ravis d’échanger avec vous.'],
    ['#contact .btn',['Discuter sur WhatsApp','Écrivez-nous sur Instagram','Suivez notre parcours sur YouTube']],
    ['#src-1','Duplo (2025). Étude sur le coût des paiements transfrontaliers pour les PME nigérianes.'],
    ['#src-2','Nairametrics (1<sup>er</sup> juin 2026). '+src2+' (article en anglais).'],
    ['.disclaim-foot','NTKT est un projet étudiant indépendant. Il n’est pas affilié à OPay, et OPay ne l’a pas soutenu. OPay est une marque de son propriétaire.'],
    ['.foot > span:first-child','NTKT 1Africa, un think tank de l’E-Lab de l’African Leadership University.'],
    ['.foot > a[href="#home"]','Retour en haut']
  ];
  // Attributes: [selector, attribute, French value(s)]
  var FR_ATTR=[
    ['.stats','aria-label','NTKT en chiffres'],
    ['#about svg[role="img"]','aria-label','Diagramme circulaire : envoyer 100 000 $ par an coûte à une PME entre 105 000 $ et 110 000 $. 100 000 $ correspondent au montant envoyé, et 5 000 $ à 10 000 $ sont perdus.'],
    ['#team .tphoto img','alt',['Portrait de John M. Njoroge','Portrait d’Olusomo Orebiyii','Portrait d’Oluwalonimi Orebiyii','Portrait d’Essi Bénédicte AHADJI','Portrait d’Innocent J. Chuwa']],
    ['.ig','aria-label',['John sur Instagram','Olusomo sur Instagram','Oluwalonimi sur Instagram','Essi Bénédicte sur Instagram','Innocent sur Instagram']],
    ['.mclose','aria-label','Fermer'],
    ['.flag','aria-label',['Drapeau du Nigeria','Drapeau de la Tanzanie','Drapeau du Kenya','Drapeau du Togo']],
    ['.brings','aria-label','Apports à l’équipe'],
    ['.ntkt','aria-label','Comment nos pays d’origine forment NTKT'],
    ['.play','aria-label',['Lire la vidéo : Nous présenter','Lire la vidéo : Découvrir l’Afrique','Lire la vidéo : Help Lab','Lire la vidéo : interview Hunt for Treasure','Lire la vidéo : réflexion sur Hunt for Treasure','Lire la vidéo : Lancer notre mission']],
    ['.cview','aria-label',['Membres de l’équipe','Défis E-Lab, défilement horizontal']],
    ['.cbtn','aria-label',['Membre précédent','Membre suivant','Défi précédent','Défi suivant']],
    ['#nav','aria-label','Menu principal'],
    ['meta[name="description"]','content','NTKT 1Africa construit des paiements transfrontaliers moins chers et instantanés pour les familles et les entreprises nigérianes.']
  ];
  var TITLE_FR='NTKT 1Africa : des paiements transfrontaliers plus sûrs et plus rapides';

  // French spacing: non-breaking space before : ; ? ! % $ and inside large numbers
  function nb(s){return s.replace(/ ([:;?!%$])/g,'\u00a0$1').replace(/(\d) (\d{3})/g,'$1\u202f$2')}
  var saved=null,titleEn=document.title,root=document.documentElement;
  function each(sel,fn){[].forEach.call(document.querySelectorAll(sel),fn)}
  function pick(v,i){return Array.isArray(v)?v[i]:v}
  function save(){
    saved={html:[],attr:[]};
    FR.forEach(function(e){each(e[0],function(el){saved.html.push([el,el.innerHTML])})});
    FR_ATTR.forEach(function(e){each(e[0],function(el){saved.attr.push([el,e[1],el.getAttribute(e[1])])})});
  }
  function apply(lang){
    if(lang==='fr'){
      if(!saved)save();
      FR.forEach(function(e){each(e[0],function(el,i){var v=pick(e[1],i);if(v!=null)el.innerHTML=nb(v)})});
      FR_ATTR.forEach(function(e){each(e[0],function(el,i){var v=pick(e[2],i);if(v!=null)el.setAttribute(e[1],nb(v))})});
      document.title=nb(TITLE_FR);
    }else if(saved){
      saved.html.forEach(function(p){p[0].innerHTML=p[1]});
      saved.attr.forEach(function(p){if(p[2]==null)p[0].removeAttribute(p[1]);else p[0].setAttribute(p[1],p[2])});
      document.title=titleEn;
    }
    root.lang=lang;
    var b=document.getElementById('langBtn');
    if(b){b.textContent=lang==='fr'?'EN':'FR';b.setAttribute('lang',lang==='fr'?'en':'fr');b.setAttribute('aria-label',lang==='fr'?'Read in English':'Lire en français')}
    document.dispatchEvent(new CustomEvent('ntkt:lang',{detail:lang}));
  }
  var start='en';
  try{start=localStorage.getItem('ntkt-lang')||((navigator.language||'').slice(0,2)==='fr'?'fr':'en')}catch(e){}
  if(start==='fr')apply('fr');else apply('en');
  var btn=document.getElementById('langBtn');
  if(btn)btn.addEventListener('click',function(){var n=root.lang==='fr'?'en':'fr';apply(n);try{localStorage.setItem('ntkt-lang',n)}catch(e){}});
})();

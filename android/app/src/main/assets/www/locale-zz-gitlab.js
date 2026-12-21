'use strict';
// PhoneBox interface translations for the Gitea widget's GitLab source and its settings (docs/GITLAB.md). See docs/DEVELOPMENT.md for the
// locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Connect GitLab (for the Gitea widget with the GitLab source)",
      "s.gitlab.hint": "Read-only: the agent reads your merge requests every 5 minutes, only while a Gitea widget with the GitLab source is on an enabled page, and never changes anything. Leave the address empty for GitLab.com, or enter your own GitLab server. Paste a personal access token with the read_api scope: it is write-only, stays on this computer and goes only to that server, never to the phone or the log. Step by step: docs/GITLAB.md.",
      "s.gitlab.host": "Server address (empty for GitLab.com)",
      "s.gitlab.token": "Access token",
      "s.gitlab.removeToken": "Remove the saved token",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Turn on GitLab in Settings › Connections",
      "w.gitea.forGitlab": "For GitLab, set this widget's Source to GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea or GitLab",
      "List the pending to-dos (their titles, also from private projects)": "List the pending to-dos (their titles, also from private projects)"
    }
  },
  "tr": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab'ı bağla (GitLab kaynaklı Gitea widget'ı için)",
      "s.gitlab.hint": "Salt okunur: ajan merge request'lerinizi 5 dakikada bir, yalnızca GitLab kaynaklı bir Gitea widget'ı etkin bir sayfada olduğunda okur ve hiçbir şeyi değiştirmez. GitLab.com için adresi boş bırakın veya kendi GitLab sunucunuzu girin. read_api kapsamlı bir kişisel erişim token'ı yapıştırın: token yalnızca yazılabilir, bu bilgisayarda kalır ve yalnızca o sunucuya gider, telefona ya da günlüğe asla gitmez. Adım adım: docs/GITLAB.md.",
      "s.gitlab.host": "Sunucu adresi (GitLab.com için boş)",
      "s.gitlab.token": "Erişim token'ı",
      "s.gitlab.removeToken": "Kayıtlı token'ı kaldır",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Ayarlar › Bağlantılar'dan GitLab'ı açın",
      "w.gitea.forGitlab": "GitLab için bu widget'ın Kaynak ayarını GitLab yapın."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea veya GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Bekleyen yapılacakları listele (başlıkları, özel projelerden de)"
    },
    "panel": {
      "To-dos": "Yapılacaklar",
      "My merge requests": "Merge request'lerim"
    }
  },
  "de": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab verbinden (für das Gitea-Widget mit der Quelle GitLab)",
      "s.gitlab.hint": "Nur lesend: Der Agent liest deine Merge Requests alle 5 Minuten, nur solange ein Gitea-Widget mit der Quelle GitLab auf einer aktiven Seite ist, und ändert nichts. Lass die Adresse für GitLab.com leer oder gib deinen eigenen GitLab-Server ein. Füge ein persönliches Zugriffstoken mit dem Bereich read_api ein: Es ist nur schreibbar, bleibt auf diesem Computer und geht nur an diesen Server, nie an das Telefon oder ins Protokoll. Schritt für Schritt: docs/GITLAB.md.",
      "s.gitlab.host": "Serveradresse (leer für GitLab.com)",
      "s.gitlab.token": "Zugriffstoken",
      "s.gitlab.removeToken": "Gespeichertes Token entfernen",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Schalte GitLab unter Einstellungen › Verbindungen ein",
      "w.gitea.forGitlab": "Für GitLab stelle die Quelle dieses Widgets auf GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea oder GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Offene To-dos auflisten (ihre Titel, auch aus privaten Projekten)"
    },
    "panel": {
      "To-dos": "To-dos",
      "My merge requests": "Meine Merge Requests"
    }
  },
  "fr": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Connecter GitLab (pour le widget Gitea avec la source GitLab)",
      "s.gitlab.hint": "Lecture seule : l'agent lit vos merge requests toutes les 5 minutes, uniquement quand un widget Gitea avec la source GitLab est sur une page activée, et ne modifie rien. Laissez l'adresse vide pour GitLab.com, ou saisissez votre propre serveur GitLab. Collez un jeton d'accès personnel avec la portée read_api : il est en écriture seule, reste sur cet ordinateur et ne va qu'à ce serveur, jamais au téléphone ni au journal. Pas à pas : docs/GITLAB.md.",
      "s.gitlab.host": "Adresse du serveur (vide pour GitLab.com)",
      "s.gitlab.token": "Jeton d'accès",
      "s.gitlab.removeToken": "Supprimer le jeton enregistré",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Activez GitLab dans Paramètres › Connexions",
      "w.gitea.forGitlab": "Pour GitLab, réglez la Source de ce widget sur GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea ou GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Lister les tâches à faire en attente (leurs titres, aussi de projets privés)"
    },
    "panel": {
      "To-dos": "À faire",
      "My merge requests": "Mes merge requests"
    }
  },
  "es": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Conectar GitLab (para el widget de Gitea con la fuente GitLab)",
      "s.gitlab.hint": "Solo lectura: el agente lee tus merge requests cada 5 minutos, solo mientras haya un widget de Gitea con la fuente GitLab en una página activa, y nunca cambia nada. Deja la dirección vacía para GitLab.com o escribe tu propio servidor GitLab. Pega un token de acceso personal con el ámbito read_api: es de solo escritura, se queda en este equipo y solo va a ese servidor, nunca al teléfono ni al registro. Paso a paso: docs/GITLAB.md.",
      "s.gitlab.host": "Dirección del servidor (vacío para GitLab.com)",
      "s.gitlab.token": "Token de acceso",
      "s.gitlab.removeToken": "Quitar el token guardado",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Activa GitLab en Ajustes › Conexiones",
      "w.gitea.forGitlab": "Para GitLab, cambia la Fuente de este widget a GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea o GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Mostrar las tareas pendientes (sus títulos, también de proyectos privados)"
    },
    "panel": {
      "To-dos": "Pendientes",
      "My merge requests": "Mis merge requests"
    }
  },
  "it": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Collega GitLab (per il widget Gitea con la sorgente GitLab)",
      "s.gitlab.hint": "Sola lettura: l'agente legge le tue merge request ogni 5 minuti, solo mentre un widget Gitea con la sorgente GitLab è su una pagina attiva, e non modifica nulla. Lascia vuoto l'indirizzo per GitLab.com o inserisci il tuo server GitLab. Incolla un token di accesso personale con lo scope read_api: è di sola scrittura, resta su questo computer e va solo a quel server, mai al telefono o al registro. Passo per passo: docs/GITLAB.md.",
      "s.gitlab.host": "Indirizzo del server (vuoto per GitLab.com)",
      "s.gitlab.token": "Token di accesso",
      "s.gitlab.removeToken": "Rimuovi il token salvato",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Attiva GitLab in Impostazioni › Connessioni",
      "w.gitea.forGitlab": "Per GitLab, imposta la Sorgente di questo widget su GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea o GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Elenca le cose da fare in sospeso (i titoli, anche da progetti privati)"
    },
    "panel": {
      "To-dos": "Da fare",
      "My merge requests": "Le mie merge request"
    }
  },
  "pt": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Ligar o GitLab (para o widget Gitea com a origem GitLab)",
      "s.gitlab.hint": "Só leitura: o agente lê os seus merge requests a cada 5 minutos, apenas enquanto um widget Gitea com a origem GitLab estiver numa página ativa, e nunca altera nada. Deixe o endereço vazio para o GitLab.com ou introduza o seu próprio servidor GitLab. Cole um token de acesso pessoal com o âmbito read_api: é só de escrita, fica neste computador e vai apenas para esse servidor, nunca para o telemóvel nem para o registo. Passo a passo: docs/GITLAB.md.",
      "s.gitlab.host": "Endereço do servidor (vazio para GitLab.com)",
      "s.gitlab.token": "Token de acesso",
      "s.gitlab.removeToken": "Remover o token guardado",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Ative o GitLab em Definições › Ligações",
      "w.gitea.forGitlab": "Para o GitLab, defina a Origem deste widget como GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea ou GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Listar as tarefas pendentes (os títulos, também de projetos privados)"
    },
    "panel": {
      "To-dos": "Tarefas",
      "My merge requests": "Os meus merge requests"
    }
  },
  "pt-BR": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Conectar o GitLab (para o widget Gitea com a origem GitLab)",
      "s.gitlab.hint": "Somente leitura: o agente lê seus merge requests a cada 5 minutos, só enquanto um widget Gitea com a origem GitLab estiver em uma página ativa, e nunca altera nada. Deixe o endereço vazio para o GitLab.com ou informe seu próprio servidor GitLab. Cole um token de acesso pessoal com o escopo read_api: ele é somente gravação, fica neste computador e vai apenas para esse servidor, nunca para o celular nem para o log. Passo a passo: docs/GITLAB.md.",
      "s.gitlab.host": "Endereço do servidor (vazio para GitLab.com)",
      "s.gitlab.token": "Token de acesso",
      "s.gitlab.removeToken": "Remover o token salvo",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Ative o GitLab em Configurações › Conexões",
      "w.gitea.forGitlab": "Para o GitLab, defina a Origem deste widget como GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea ou GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Listar as tarefas pendentes (os títulos, também de projetos privados)"
    },
    "panel": {
      "To-dos": "Tarefas",
      "My merge requests": "Meus merge requests"
    }
  },
  "ro": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Conectează GitLab (pentru widgetul Gitea cu sursa GitLab)",
      "s.gitlab.hint": "Doar citire: agentul îți citește merge request-urile la fiecare 5 minute, doar cât timp un widget Gitea cu sursa GitLab este pe o pagină activă, și nu schimbă nimic. Lasă adresa goală pentru GitLab.com sau introdu propriul server GitLab. Lipește un token de acces personal cu scope-ul read_api: este doar de scriere, rămâne pe acest computer și merge doar la acel server, niciodată la telefon sau în jurnal. Pas cu pas: docs/GITLAB.md.",
      "s.gitlab.host": "Adresa serverului (gol pentru GitLab.com)",
      "s.gitlab.token": "Token de acces",
      "s.gitlab.removeToken": "Elimină tokenul salvat",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Activează GitLab în Setări › Conexiuni",
      "w.gitea.forGitlab": "Pentru GitLab, setează Sursa acestui widget pe GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea sau GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Afișează sarcinile în așteptare (titlurile, și din proiecte private)"
    },
    "panel": {
      "To-dos": "De făcut",
      "My merge requests": "Merge request-urile mele"
    }
  },
  "nl": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab koppelen (voor de Gitea-widget met bron GitLab)",
      "s.gitlab.hint": "Alleen lezen: de agent leest je merge requests elke 5 minuten, alleen zolang een Gitea-widget met bron GitLab op een ingeschakelde pagina staat, en verandert niets. Laat het adres leeg voor GitLab.com of vul je eigen GitLab-server in. Plak een persoonlijk toegangstoken met de scope read_api: het is alleen-schrijven, blijft op deze computer en gaat alleen naar die server, nooit naar de telefoon of het logboek. Stap voor stap: docs/GITLAB.md.",
      "s.gitlab.host": "Serveradres (leeg voor GitLab.com)",
      "s.gitlab.token": "Toegangstoken",
      "s.gitlab.removeToken": "Opgeslagen token verwijderen",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Zet GitLab aan in Instellingen › Verbindingen",
      "w.gitea.forGitlab": "Voor GitLab: zet de Bron van deze widget op GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea of GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Openstaande to-do's tonen (hun titels, ook uit privéprojecten)"
    },
    "panel": {
      "To-dos": "To-do's",
      "My merge requests": "Mijn merge requests"
    }
  },
  "pl": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Połącz GitLab (dla widżetu Gitea ze źródłem GitLab)",
      "s.gitlab.hint": "Tylko odczyt: agent odczytuje Twoje merge requesty co 5 minut, tylko gdy widżet Gitea ze źródłem GitLab jest na włączonej stronie, i niczego nie zmienia. Zostaw adres pusty dla GitLab.com albo wpisz własny serwer GitLab. Wklej osobisty token dostępu z zakresem read_api: jest tylko do zapisu, zostaje na tym komputerze i trafia tylko do tego serwera, nigdy do telefonu ani do dziennika. Krok po kroku: docs/GITLAB.md.",
      "s.gitlab.host": "Adres serwera (puste dla GitLab.com)",
      "s.gitlab.token": "Token dostępu",
      "s.gitlab.removeToken": "Usuń zapisany token",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Włącz GitLab w Ustawienia › Połączenia",
      "w.gitea.forGitlab": "Dla GitLab ustaw Źródło tego widżetu na GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea lub GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Pokazuj oczekujące zadania do zrobienia (ich tytuły, także z prywatnych projektów)"
    },
    "panel": {
      "To-dos": "Do zrobienia",
      "My merge requests": "Moje merge requesty"
    }
  },
  "ru": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Подключить GitLab (для виджета Gitea с источником GitLab)",
      "s.gitlab.hint": "Только чтение: агент читает ваши merge request'ы каждые 5 минут, только пока виджет Gitea с источником GitLab находится на включённой странице, и ничего не меняет. Оставьте адрес пустым для GitLab.com или укажите свой сервер GitLab. Вставьте персональный токен доступа с областью read_api: он доступен только для записи, остаётся на этом компьютере и уходит только на этот сервер, никогда на телефон или в журнал. Пошагово: docs/GITLAB.md.",
      "s.gitlab.host": "Адрес сервера (пусто для GitLab.com)",
      "s.gitlab.token": "Токен доступа",
      "s.gitlab.removeToken": "Удалить сохранённый токен",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Включите GitLab в Настройки › Подключения",
      "w.gitea.forGitlab": "Для GitLab выберите в этом виджете Источник: GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea или GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Показывать ожидающие задачи (их заголовки, в том числе из приватных проектов)"
    },
    "panel": {
      "To-dos": "Задачи",
      "My merge requests": "Мои merge request'ы"
    }
  },
  "el": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Σύνδεση GitLab (για το widget Gitea με πηγή GitLab)",
      "s.gitlab.hint": "Μόνο ανάγνωση: ο agent διαβάζει τα merge request σας κάθε 5 λεπτά, μόνο όσο ένα widget Gitea με πηγή GitLab βρίσκεται σε ενεργή σελίδα, και δεν αλλάζει τίποτα. Αφήστε τη διεύθυνση κενή για το GitLab.com ή εισαγάγετε τον δικό σας διακομιστή GitLab. Επικολλήστε ένα προσωπικό διακριτικό πρόσβασης με εμβέλεια read_api: είναι μόνο για εγγραφή, μένει σε αυτόν τον υπολογιστή και πηγαίνει μόνο σε αυτόν τον διακομιστή, ποτέ στο τηλέφωνο ή στο αρχείο καταγραφής. Βήμα προς βήμα: docs/GITLAB.md.",
      "s.gitlab.host": "Διεύθυνση διακομιστή (κενό για GitLab.com)",
      "s.gitlab.token": "Διακριτικό πρόσβασης",
      "s.gitlab.removeToken": "Αφαίρεση του αποθηκευμένου token",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Ενεργοποιήστε το GitLab στις Ρυθμίσεις › Συνδέσεις",
      "w.gitea.forGitlab": "Για το GitLab, ορίστε την Πηγή αυτού του widget σε GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea ή GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Εμφάνιση των εκκρεμών εργασιών (οι τίτλοι τους, και από ιδιωτικά έργα)"
    },
    "panel": {
      "To-dos": "Εκκρεμότητες",
      "My merge requests": "Τα merge request μου"
    }
  },
  "vi": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Kết nối GitLab (cho widget Gitea với nguồn GitLab)",
      "s.gitlab.hint": "Chỉ đọc: tác tử đọc các merge request của bạn mỗi 5 phút, chỉ khi một widget Gitea với nguồn GitLab nằm trên trang đang bật, và không thay đổi gì. Để trống địa chỉ cho GitLab.com, hoặc nhập máy chủ GitLab của riêng bạn. Dán một token truy cập cá nhân có phạm vi read_api: token chỉ ghi, ở lại trên máy tính này và chỉ gửi tới máy chủ đó, không bao giờ tới điện thoại hay nhật ký. Từng bước: docs/GITLAB.md.",
      "s.gitlab.host": "Địa chỉ máy chủ (để trống cho GitLab.com)",
      "s.gitlab.token": "Token truy cập",
      "s.gitlab.removeToken": "Xóa token đã lưu",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Bật GitLab trong Cài đặt › Kết nối",
      "w.gitea.forGitlab": "Với GitLab, đặt Nguồn của widget này thành GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea hoặc GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Liệt kê các việc cần làm đang chờ (tiêu đề, cả từ dự án riêng tư)"
    },
    "panel": {
      "To-dos": "Việc cần làm",
      "My merge requests": "Merge request của tôi"
    }
  },
  "zh": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "连接 GitLab（用于来源为 GitLab 的 Gitea 小组件）",
      "s.gitlab.hint": "只读：仅当来源为 GitLab 的 Gitea 小组件位于已启用的页面上时，代理每 5 分钟读取一次你的合并请求，且不会更改任何内容。使用 GitLab.com 时地址留空，或填写你自己的 GitLab 服务器。粘贴一个具有 read_api 范围的个人访问令牌：它只写不读，保存在这台电脑上，只发送到该服务器，绝不发送到手机或日志。分步说明：docs/GITLAB.md。",
      "s.gitlab.host": "服务器地址 （GitLab.com 留空）",
      "s.gitlab.token": "访问令牌",
      "s.gitlab.removeToken": "删除已保存的令牌",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "在 设置 › 连接 中打开 GitLab",
      "w.gitea.forGitlab": "如需 GitLab，请将此小组件的来源设为 GitLab。"
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea 或 GitLab",
      "List the pending to-dos (their titles, also from private projects)": "列出待办事项（其标题，也包括私有项目中的）"
    },
    "panel": {
      "To-dos": "待办事项",
      "My merge requests": "我的合并请求"
    }
  },
  "ja": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab を接続（ソースが GitLab の Gitea ウィジェット用）",
      "s.gitlab.hint": "読み取り専用：ソースが GitLab の Gitea ウィジェットが有効なページにある間だけ、エージェントは 5 分ごとにマージリクエストを読み取り、何も変更しません。GitLab.com の場合はアドレスを空のままにし、独自の GitLab サーバーの場合はそのアドレスを入力します。read_api スコープの個人アクセストークンを貼り付けてください。書き込み専用で、このコンピューターに保存され、そのサーバーにだけ送られ、電話やログには送られません。手順：docs/GITLAB.md。",
      "s.gitlab.host": "サーバーアドレス （GitLab.com の場合は空）",
      "s.gitlab.token": "アクセストークン",
      "s.gitlab.removeToken": "保存済みのトークンを削除",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "設定 › 接続 で GitLab をオンにしてください",
      "w.gitea.forGitlab": "GitLab を使うには、このウィジェットのソースを GitLab にしてください。"
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea または GitLab",
      "List the pending to-dos (their titles, also from private projects)": "未完了の To-Do を一覧表示（タイトル。非公開プロジェクトのものも含む）"
    },
    "panel": {
      "To-dos": "To-Do",
      "My merge requests": "自分のマージリクエスト"
    }
  },
  "ko": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab 연결 (소스가 GitLab인 Gitea 위젯용)",
      "s.gitlab.hint": "읽기 전용: 소스가 GitLab인 Gitea 위젯이 활성화된 페이지에 있을 때만 에이전트가 5분마다 머지 리퀘스트를 읽으며, 아무것도 변경하지 않습니다. GitLab.com이면 주소를 비워 두고, 자체 GitLab 서버라면 주소를 입력하세요. read_api 범위의 개인 액세스 토큰을 붙여 넣으세요. 토큰은 쓰기 전용이며 이 컴퓨터에 남고 해당 서버로만 전송되며, 휴대폰이나 로그로는 절대 전송되지 않습니다. 단계별 안내: docs/GITLAB.md.",
      "s.gitlab.host": "서버 주소 (GitLab.com이면 비워 두기)",
      "s.gitlab.token": "액세스 토큰",
      "s.gitlab.removeToken": "저장된 토큰 삭제",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "설정 › 연결에서 GitLab을 켜세요",
      "w.gitea.forGitlab": "GitLab을 쓰려면 이 위젯의 소스를 GitLab으로 설정하세요."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea 또는 GitLab",
      "List the pending to-dos (their titles, also from private projects)": "대기 중인 할 일 표시 (제목, 비공개 프로젝트 포함)"
    },
    "panel": {
      "To-dos": "할 일",
      "My merge requests": "내 머지 리퀘스트"
    }
  },
  "id": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Hubungkan GitLab (untuk widget Gitea dengan sumber GitLab)",
      "s.gitlab.hint": "Hanya baca: agen membaca merge request Anda setiap 5 menit, hanya selama widget Gitea dengan sumber GitLab ada di halaman yang aktif, dan tidak mengubah apa pun. Biarkan alamat kosong untuk GitLab.com, atau masukkan server GitLab Anda sendiri. Tempelkan token akses pribadi dengan cakupan read_api: token hanya-tulis, tetap di komputer ini dan hanya dikirim ke server itu, tidak pernah ke ponsel atau log. Langkah demi langkah: docs/GITLAB.md.",
      "s.gitlab.host": "Alamat server (kosong untuk GitLab.com)",
      "s.gitlab.token": "Token akses",
      "s.gitlab.removeToken": "Hapus token tersimpan",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Nyalakan GitLab di Pengaturan › Koneksi",
      "w.gitea.forGitlab": "Untuk GitLab, atur Sumber widget ini ke GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea atau GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Tampilkan tugas yang tertunda (judulnya, juga dari proyek privat)"
    },
    "panel": {
      "To-dos": "Tugas",
      "My merge requests": "Merge request saya"
    }
  },
  "th": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "เชื่อมต่อ GitLab (สำหรับวิดเจ็ต Gitea ที่ใช้แหล่ง GitLab)",
      "s.gitlab.hint": "อ่านอย่างเดียว: เอเจนต์อ่าน merge request ของคุณทุก 5 นาที เฉพาะเมื่อมีวิดเจ็ต Gitea ที่ใช้แหล่ง GitLab อยู่บนหน้าที่เปิดใช้งาน และไม่เปลี่ยนแปลงสิ่งใด เว้นที่อยู่ว่างไว้สำหรับ GitLab.com หรือใส่เซิร์ฟเวอร์ GitLab ของคุณเอง วางโทเค็นการเข้าถึงส่วนบุคคลที่มีขอบเขต read_api: โทเค็นเขียนได้อย่างเดียว อยู่บนคอมพิวเตอร์เครื่องนี้และส่งไปยังเซิร์ฟเวอร์นั้นเท่านั้น ไม่ส่งไปยังโทรศัพท์หรือบันทึก ทีละขั้นตอน: docs/GITLAB.md",
      "s.gitlab.host": "ที่อยู่เซิร์ฟเวอร์ (เว้นว่างสำหรับ GitLab.com)",
      "s.gitlab.token": "โทเค็นการเข้าถึง",
      "s.gitlab.removeToken": "ลบโทเค็นที่บันทึกไว้",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "เปิด GitLab ใน การตั้งค่า › การเชื่อมต่อ",
      "w.gitea.forGitlab": "สำหรับ GitLab ให้ตั้งแหล่งของวิดเจ็ตนี้เป็น GitLab"
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea หรือ GitLab",
      "List the pending to-dos (their titles, also from private projects)": "แสดงสิ่งที่ต้องทำที่ค้างอยู่ (ชื่อเรื่อง รวมถึงจากโปรเจกต์ส่วนตัว)"
    },
    "panel": {
      "To-dos": "สิ่งที่ต้องทำ",
      "My merge requests": "merge request ของฉัน"
    }
  },
  "uk": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Підключити GitLab (для віджета Gitea з джерелом GitLab)",
      "s.gitlab.hint": "Лише читання: агент читає ваші merge request'и кожні 5 хвилин, лише поки віджет Gitea з джерелом GitLab є на увімкненій сторінці, і нічого не змінює. Залиште адресу порожньою для GitLab.com або вкажіть власний сервер GitLab. Вставте персональний токен доступу з областю read_api: він лише для запису, залишається на цьому комп'ютері й надсилається лише на цей сервер, ніколи на телефон чи в журнал. Покроково: docs/GITLAB.md.",
      "s.gitlab.host": "Адреса сервера (порожньо для GitLab.com)",
      "s.gitlab.token": "Токен доступу",
      "s.gitlab.removeToken": "Видалити збережений токен",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Увімкніть GitLab у Налаштування › Підключення",
      "w.gitea.forGitlab": "Для GitLab виберіть у цьому віджеті Джерело: GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea або GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Показувати очікувані завдання (їхні заголовки, зокрема з приватних проєктів)"
    },
    "panel": {
      "To-dos": "Завдання",
      "My merge requests": "Мої merge request'и"
    }
  },
  "hi": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "GitLab कनेक्ट करें (GitLab स्रोत वाले Gitea विजेट के लिए)",
      "s.gitlab.hint": "केवल पढ़ने के लिए: एजेंट हर 5 मिनट में आपके मर्ज अनुरोध पढ़ता है, केवल तब जब GitLab स्रोत वाला कोई Gitea विजेट किसी सक्षम पेज पर हो, और कुछ भी नहीं बदलता। GitLab.com के लिए पता खाली छोड़ें, या अपना GitLab सर्वर दर्ज करें। read_api स्कोप वाला एक व्यक्तिगत एक्सेस टोकन चिपकाएँ: यह केवल-लेखन है, इसी कंप्यूटर पर रहता है और केवल उसी सर्वर पर जाता है, फ़ोन या लॉग में कभी नहीं। चरण दर चरण: docs/GITLAB.md.",
      "s.gitlab.host": "सर्वर पता (GitLab.com के लिए खाली)",
      "s.gitlab.token": "एक्सेस टोकन",
      "s.gitlab.removeToken": "सहेजा गया टोकन हटाएँ",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "सेटिंग्स › कनेक्शन में GitLab चालू करें",
      "w.gitea.forGitlab": "GitLab के लिए, इस विजेट का स्रोत GitLab पर सेट करें।"
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea या GitLab",
      "List the pending to-dos (their titles, also from private projects)": "लंबित कार्य दिखाएँ (उनके शीर्षक, निजी प्रोजेक्ट से भी)"
    },
    "panel": {
      "To-dos": "कार्य",
      "My merge requests": "मेरे मर्ज अनुरोध"
    }
  },
  "cs": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "Připojit GitLab (pro widget Gitea se zdrojem GitLab)",
      "s.gitlab.hint": "Jen pro čtení: agent čte vaše merge requesty každých 5 minut, jen dokud je widget Gitea se zdrojem GitLab na zapnuté stránce, a nic nemění. Pro GitLab.com nechte adresu prázdnou, nebo zadejte vlastní server GitLab. Vložte osobní přístupový token s rozsahem read_api: je jen pro zápis, zůstává v tomto počítači a jde jen na tento server, nikdy do telefonu ani do protokolu. Krok za krokem: docs/GITLAB.md.",
      "s.gitlab.host": "Adresa serveru (prázdné pro GitLab.com)",
      "s.gitlab.token": "Přístupový token",
      "s.gitlab.removeToken": "Odebrat uložený token",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "Zapněte GitLab v Nastavení › Připojení",
      "w.gitea.forGitlab": "Pro GitLab nastavte Zdroj tohoto widgetu na GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea nebo GitLab",
      "List the pending to-dos (their titles, also from private projects)": "Zobrazit čekající úkoly (jejich názvy, i ze soukromých projektů)"
    },
    "panel": {
      "To-dos": "Úkoly",
      "My merge requests": "Moje merge requesty"
    }
  },
  "ar": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "ربط GitLab (لأداة Gitea بمصدر GitLab)",
      "s.gitlab.hint": "للقراءة فقط: يقرأ الوكيل طلبات الدمج الخاصة بك كل 5 دقائق، فقط ما دامت أداة Gitea بمصدر GitLab على صفحة مفعّلة، ولا يغيّر أي شيء. اترك العنوان فارغًا لـ GitLab.com، أو أدخل خادم GitLab الخاص بك. الصق رمز وصول شخصيًا بنطاق read_api: إنه للكتابة فقط، يبقى على هذا الحاسوب ويذهب إلى ذلك الخادم فقط، ولا يصل أبدًا إلى الهاتف أو السجل. خطوة بخطوة: docs/GITLAB.md.",
      "s.gitlab.host": "عنوان الخادم (فارغ لـ GitLab.com)",
      "s.gitlab.token": "رمز الوصول",
      "s.gitlab.removeToken": "إزالة الرمز المحفوظ",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "فعّل GitLab من الإعدادات › الاتصالات",
      "w.gitea.forGitlab": "لاستخدام GitLab، اضبط مصدر هذه الأداة على GitLab."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea أو GitLab",
      "List the pending to-dos (their titles, also from private projects)": "عرض المهام المعلّقة (عناوينها، ومنها ما في المشاريع الخاصة)"
    },
    "panel": {
      "To-dos": "المهام",
      "My merge requests": "طلبات الدمج الخاصة بي"
    }
  },
  "fa": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "اتصال GitLab (برای ابزارک Gitea با منبع GitLab)",
      "s.gitlab.hint": "فقط خواندنی: عامل هر ۵ دقیقه درخواست‌های ادغام شما را می‌خواند، فقط تا وقتی ابزارک Gitea با منبع GitLab روی یک صفحهٔ فعال باشد، و هیچ چیزی را تغییر نمی‌دهد. برای GitLab.com نشانی را خالی بگذارید، یا سرور GitLab خودتان را وارد کنید. یک توکن دسترسی شخصی با دامنهٔ read_api بچسبانید: فقط‌نوشتنی است، روی همین رایانه می‌ماند و فقط به همان سرور می‌رود، هرگز به تلفن یا گزارش نمی‌رود. گام به گام: docs/GITLAB.md.",
      "s.gitlab.host": "نشانی سرور (خالی برای GitLab.com)",
      "s.gitlab.token": "توکن دسترسی",
      "s.gitlab.removeToken": "حذف توکن ذخیره‌شده",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "GitLab را در تنظیمات › اتصال‌ها روشن کنید",
      "w.gitea.forGitlab": "برای GitLab، منبع این ابزارک را روی GitLab بگذارید."
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea یا GitLab",
      "List the pending to-dos (their titles, also from private projects)": "نمایش کارهای در انتظار (عنوان‌هایشان، از پروژه‌های خصوصی هم)"
    },
    "panel": {
      "To-dos": "کارها",
      "My merge requests": "درخواست‌های ادغام من"
    }
  },
  "zh-Hant": {
    "strings": {
      "s.gitlab.title": "GitLab",
      "s.gitlab.enable": "連接 GitLab（用於來源為 GitLab 的 Gitea 小工具）",
      "s.gitlab.hint": "唯讀：只有在來源為 GitLab 的 Gitea 小工具位於已啟用的頁面時，代理程式才會每 5 分鐘讀取一次你的合併請求，且不會變更任何內容。使用 GitLab.com 時位址留空，或填入你自己的 GitLab 伺服器。貼上具有 read_api 範圍的個人存取權杖：它只能寫入，保存在這台電腦上，只會傳送到該伺服器，絕不會傳到手機或記錄檔。逐步說明：docs/GITLAB.md。",
      "s.gitlab.host": "伺服器位址 （GitLab.com 留空）",
      "s.gitlab.token": "存取權杖",
      "s.gitlab.removeToken": "移除已儲存的權杖",
      "w.gitlab.title": "GitLab",
      "w.gitlab.turnOn": "在 設定 › 連線 中開啟 GitLab",
      "w.gitea.forGitlab": "如需 GitLab，請將此小工具的來源設為 GitLab。"
    },
    "catalog": {
      "GitLab": "GitLab",
      "Gitea or GitLab": "Gitea 或 GitLab",
      "List the pending to-dos (their titles, also from private projects)": "列出待辦事項（其標題，也包括私人專案中的）"
    },
    "panel": {
      "To-dos": "待辦事項",
      "My merge requests": "我的合併請求"
    }
  }
}));

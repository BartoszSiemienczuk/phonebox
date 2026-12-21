'use strict';
// PhoneBox interface translations for the Gitea widget and its settings (docs/GITEA.md). See docs/DEVELOPMENT.md for the
// locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Connect Gitea (for the Gitea widget)",
      "s.gitea.hint": "Read-only: the agent reads your pull requests every 5 minutes, only while a Gitea widget is on an enabled page, and never changes anything. Paste the server's address and an access token: it is write-only, stays on this computer and goes only to that server, never to the phone or the log. Step by step: docs/GITEA.md.",
      "s.gitea.host": "Server address",
      "s.gitea.token": "Access token",
      "s.gitea.removeToken": "Remove the saved token",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Turn on Gitea in Settings › Connections"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md)."
    }
  },
  "tr": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea'yı bağla (Gitea widget'ı için)",
      "s.gitea.hint": "Salt okunur: ajan pull request'lerinizi 5 dakikada bir, yalnızca bir Gitea widget'ı etkin bir sayfada olduğunda okur ve hiçbir şeyi değiştirmez. Sunucunun adresini ve bir erişim token'ı yapıştırın: token yalnızca yazılabilir, bu bilgisayarda kalır ve yalnızca o sunucuya gider, telefona ya da günlüğe asla gitmez. Adım adım: docs/GITEA.md.",
      "s.gitea.host": "Sunucu adresi",
      "s.gitea.token": "Erişim token'ı",
      "s.gitea.removeToken": "Kayıtlı token'ı kaldır",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Ayarlar › Bağlantılar'dan Gitea'yı açın"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "İnceleme istekleri, CI durumuyla pull/merge request'leriniz ve kendi Gitea sunucunuzdan, GitLab.com'dan ya da kendi GitLab sunucunuzdan bildirimler veya yapılacaklar (salt okunur; erişim token'ı gerekir, bkz. docs/GITEA.md veya docs/GITLAB.md)."
    }
  },
  "de": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea verbinden (für das Gitea-Widget)",
      "s.gitea.hint": "Nur lesend: Der Agent liest alle 5 Minuten deine Pull-Anfragen, nur solange ein Gitea-Widget auf einer aktiven Seite ist, und ändert nie etwas. Füge die Adresse des Servers und ein Zugriffstoken ein: Das Token kann nur geschrieben werden, bleibt auf diesem Computer und geht nur an diesen Server, nie ans Telefon oder ins Protokoll. Schritt für Schritt: docs/GITEA.md.",
      "s.gitea.host": "Serveradresse",
      "s.gitea.token": "Zugriffstoken",
      "s.gitea.removeToken": "Gespeichertes Token entfernen",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Schalte Gitea unter Einstellungen › Verbindungen ein"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Review-Anfragen, deine Pull- bzw. Merge Requests mit CI sowie Benachrichtigungen oder To-dos von deinem eigenen Gitea-Server, GitLab.com oder deinem eigenen GitLab-Server (nur lesend; braucht ein Zugriffstoken, siehe docs/GITEA.md oder docs/GITLAB.md)."
    }
  },
  "fr": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Connecter Gitea (pour le widget Gitea)",
      "s.gitea.hint": "Lecture seule : l'agent lit vos pull requests toutes les 5 minutes, uniquement tant qu'un widget Gitea est sur une page activée, et ne modifie rien. Collez l'adresse du serveur et un jeton d'accès : le jeton est en écriture seule, reste sur cet ordinateur et n'est envoyé qu'à ce serveur, jamais au téléphone ni au journal. Pas à pas : docs/GITEA.md.",
      "s.gitea.host": "Adresse du serveur",
      "s.gitea.token": "Jeton d'accès",
      "s.gitea.removeToken": "Supprimer le jeton enregistré",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Activez Gitea dans Paramètres › Connexions"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Demandes de revue, vos pull ou merge requests avec leur CI, et notifications ou tâches à faire depuis votre propre serveur Gitea, GitLab.com ou votre propre serveur GitLab (lecture seule ; nécessite un jeton d'accès, voir docs/GITEA.md ou docs/GITLAB.md)."
    }
  },
  "es": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Conectar Gitea (para el widget de Gitea)",
      "s.gitea.hint": "Solo lectura: el agente lee tus pull requests cada 5 minutos, solo mientras un widget de Gitea esté en una página activada, y nunca cambia nada. Pega la dirección del servidor y un token de acceso: el token es de solo escritura, se queda en este ordenador y solo se envía a ese servidor, nunca al teléfono ni al registro. Paso a paso: docs/GITEA.md.",
      "s.gitea.host": "Dirección del servidor",
      "s.gitea.token": "Token de acceso",
      "s.gitea.removeToken": "Quitar el token guardado",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Activa Gitea en Ajustes › Conexiones"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Solicitudes de revisión, tus pull o merge requests con CI, y notificaciones o tareas pendientes de tu propio servidor Gitea, GitLab.com o tu propio servidor GitLab (solo lectura; necesita un token de acceso, consulta docs/GITEA.md o docs/GITLAB.md)."
    }
  },
  "it": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Collega Gitea (per il widget Gitea)",
      "s.gitea.hint": "Solo lettura: l'agente legge le tue richieste pull ogni 5 minuti, solo mentre un widget Gitea è su una pagina attiva, e non cambia mai nulla. Incolla l'indirizzo del server e un token di accesso: il token è di sola scrittura, resta su questo computer e viene inviato solo a quel server, mai al telefono o al log. Passo passo: docs/GITEA.md.",
      "s.gitea.host": "Indirizzo del server",
      "s.gitea.token": "Token di accesso",
      "s.gitea.removeToken": "Rimuovi il token salvato",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Attiva Gitea in Impostazioni › Connessioni"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Richieste di revisione, le tue pull o merge request con la CI, e notifiche o cose da fare dal tuo server Gitea, da GitLab.com o dal tuo server GitLab (sola lettura; serve un token di accesso, vedi docs/GITEA.md o docs/GITLAB.md)."
    }
  },
  "pt": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Ligar o Gitea (para o widget do Gitea)",
      "s.gitea.hint": "Só de leitura: o agente lê as suas pull requests a cada 5 minutos, apenas enquanto um widget do Gitea estiver numa página ativa, e nunca muda nada. Cole o endereço do servidor e um token de acesso: o token é só de escrita, fica neste computador e só é enviado para esse servidor, nunca para o telemóvel nem para o registo. Passo a passo: docs/GITEA.md.",
      "s.gitea.host": "Endereço do servidor",
      "s.gitea.token": "Token de acesso",
      "s.gitea.removeToken": "Remover o token guardado",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Ative o Gitea em Definições › Ligações"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Pedidos de revisão, os seus pull ou merge requests com CI, e notificações ou tarefas pendentes do seu próprio servidor Gitea, do GitLab.com ou do seu próprio servidor GitLab (só leitura; precisa de um token de acesso, veja docs/GITEA.md ou docs/GITLAB.md)."
    }
  },
  "pt-BR": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Conectar ao Gitea (para o widget do Gitea)",
      "s.gitea.hint": "Somente leitura: o agente lê seus pull requests a cada 5 minutos, só enquanto um widget do Gitea estiver em uma página ativada, e nunca muda nada. Cole o endereço do servidor e um token de acesso: o token é somente gravação, fica neste computador e vai só para esse servidor, nunca para o telefone nem para o log. Passo a passo: docs/GITEA.md.",
      "s.gitea.host": "Endereço do servidor",
      "s.gitea.token": "Token de acesso",
      "s.gitea.removeToken": "Remover o token salvo",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Ative o Gitea em Configurações › Conexões"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Pedidos de revisão, seus pull ou merge requests com CI, e notificações ou tarefas pendentes do seu próprio servidor Gitea, do GitLab.com ou do seu próprio servidor GitLab (somente leitura; precisa de um token de acesso, veja docs/GITEA.md ou docs/GITLAB.md)."
    }
  },
  "ro": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Conectează Gitea (pentru widgetul Gitea)",
      "s.gitea.hint": "Doar citire: agentul îți citește pull request-urile la 5 minute, doar cât timp un widget Gitea este pe o pagină activată, și nu schimbă nimic. Lipește adresa serverului și un token de acces: tokenul poate fi doar scris, rămâne pe acest computer și merge doar la acel server, niciodată la telefon sau în jurnal. Pas cu pas: docs/GITEA.md.",
      "s.gitea.host": "Adresa serverului",
      "s.gitea.token": "Token de acces",
      "s.gitea.removeToken": "Elimină tokenul salvat",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Activează Gitea în Setări › Conexiuni"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Cereri de review, pull sau merge request-urile tale cu CI și notificări sau sarcini de făcut de pe propriul server Gitea, de pe GitLab.com sau de pe propriul server GitLab (doar citire; necesită un token de acces, vezi docs/GITEA.md sau docs/GITLAB.md)."
    }
  },
  "nl": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea verbinden (voor de Gitea-widget)",
      "s.gitea.hint": "Alleen lezen: de agent leest je pull requests elke 5 minuten, alleen terwijl een Gitea-widget op een ingeschakelde pagina staat, en verandert nooit iets. Plak het adres van de server en een toegangstoken: het token is alleen-schrijven, blijft op deze computer en gaat alleen naar die server, nooit naar de telefoon of het logboek. Stap voor stap: docs/GITEA.md.",
      "s.gitea.host": "Serveradres",
      "s.gitea.token": "Toegangstoken",
      "s.gitea.removeToken": "Opgeslagen token verwijderen",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Zet Gitea aan in Instellingen › Verbindingen"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Reviewverzoeken, je pull- of merge requests met CI, en meldingen of to-do's van je eigen Gitea-server, GitLab.com of je eigen GitLab-server (alleen lezen; vereist een toegangstoken, zie docs/GITEA.md of docs/GITLAB.md)."
    }
  },
  "pl": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Połącz Gitea (dla widżetu Gitea)",
      "s.gitea.hint": "Tylko do odczytu: agent czyta twoje pull requesty co 5 minut, tylko gdy widżet Gitea jest na włączonej stronie, i nigdy nic nie zmienia. Wklej adres serwera i token dostępu: token jest tylko do zapisu, zostaje na tym komputerze i trafia tylko na ten serwer, nigdy do telefonu ani do dziennika. Krok po kroku: docs/GITEA.md.",
      "s.gitea.host": "Adres serwera",
      "s.gitea.token": "Token dostępu",
      "s.gitea.removeToken": "Usuń zapisany token",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Włącz Gitea w Ustawienia › Połączenia"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Prośby o review, Twoje pull lub merge requesty z CI oraz powiadomienia lub zadania do zrobienia z Twojego serwera Gitea, GitLab.com lub Twojego serwera GitLab (tylko odczyt; wymaga tokenu dostępu, zobacz docs/GITEA.md lub docs/GITLAB.md)."
    }
  },
  "ru": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Подключить Gitea (для виджета Gitea)",
      "s.gitea.hint": "Только чтение: агент читает ваши pull request'ы каждые 5 минут, только пока виджет Gitea включён на активной странице, и ничего не меняет. Вставьте адрес сервера и токен доступа: токен можно только записать, он остаётся на этом компьютере и уходит только на этот сервер, никогда на телефон и не в журнал. Пошагово: docs/GITEA.md.",
      "s.gitea.host": "Адрес сервера",
      "s.gitea.token": "Токен доступа",
      "s.gitea.removeToken": "Удалить сохранённый токен",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Включите Gitea в Настройки › Подключения"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Запросы на ревью, ваши pull или merge request'ы с CI, а также уведомления или задачи из вашего сервера Gitea, GitLab.com или вашего сервера GitLab (только чтение; нужен токен доступа, см. docs/GITEA.md или docs/GITLAB.md)."
    }
  },
  "el": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Σύνδεση Gitea (για το widget Gitea)",
      "s.gitea.hint": "Μόνο ανάγνωση: ο πράκτορας διαβάζει τα pull request σου κάθε 5 λεπτά, μόνο όσο ένα widget Gitea είναι σε ενεργή σελίδα, και δεν αλλάζει ποτέ τίποτα. Επικόλλησε τη διεύθυνση του διακομιστή και ένα διακριτικό πρόσβασης: το token γράφεται μόνο, μένει σε αυτόν τον υπολογιστή και πηγαίνει μόνο σε εκείνον τον διακομιστή, ποτέ στο τηλέφωνο ή στο αρχείο καταγραφής. Βήμα προς βήμα: docs/GITEA.md.",
      "s.gitea.host": "Διεύθυνση διακομιστή",
      "s.gitea.token": "Διακριτικό πρόσβασης",
      "s.gitea.removeToken": "Αφαίρεση του αποθηκευμένου token",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Ενεργοποιήστε το Gitea στις Ρυθμίσεις › Συνδέσεις"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Αιτήματα ελέγχου, τα pull ή merge request σας με CI, και ειδοποιήσεις ή εκκρεμότητες από τον δικό σας διακομιστή Gitea, το GitLab.com ή τον δικό σας διακομιστή GitLab (μόνο ανάγνωση· χρειάζεται διακριτικό πρόσβασης, δείτε docs/GITEA.md ή docs/GITLAB.md)."
    }
  },
  "vi": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Kết nối Gitea (cho tiện ích Gitea)",
      "s.gitea.hint": "Chỉ đọc: trợ lý đọc các pull request của bạn mỗi 5 phút, chỉ khi một tiện ích Gitea nằm trên trang đang bật, và không bao giờ thay đổi gì. Dán địa chỉ máy chủ và một token truy cập: token chỉ ghi, nằm trên máy tính này và chỉ được gửi tới máy chủ đó, không bao giờ tới điện thoại hay nhật ký. Hướng dẫn từng bước: docs/GITEA.md.",
      "s.gitea.host": "Địa chỉ máy chủ",
      "s.gitea.token": "Token truy cập",
      "s.gitea.removeToken": "Xóa token đã lưu",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Bật Gitea trong Cài đặt › Kết nối"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Yêu cầu review, các pull hoặc merge request của bạn kèm CI, cùng thông báo hoặc việc cần làm từ máy chủ Gitea của bạn, GitLab.com hoặc máy chủ GitLab của bạn (chỉ đọc; cần token truy cập, xem docs/GITEA.md hoặc docs/GITLAB.md)."
    }
  },
  "zh": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "连接 Gitea（用于 Gitea 小组件）",
      "s.gitea.hint": "只读：代理每 5 分钟读取一次你的 pull request，仅当启用页面上有 Gitea 小组件时，并且从不修改任何内容。粘贴服务器地址和访问令牌：令牌只能写入，保留在此电脑上，只发送到该服务器，绝不会发送到手机或写入日志。分步说明：docs/GITEA.md。",
      "s.gitea.host": "服务器地址",
      "s.gitea.token": "访问令牌",
      "s.gitea.removeToken": "删除已保存的令牌",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "请在 设置 › 连接 中开启 Gitea"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "来自你自己的 Gitea 服务器、GitLab.com 或你自己的 GitLab 服务器的审查请求、带 CI 状态的拉取/合并请求，以及通知或待办事项（只读；需要访问令牌，参见 docs/GITEA.md 或 docs/GITLAB.md）。"
    }
  },
  "ja": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea を接続 (Gitea ウィジェット用)",
      "s.gitea.hint": "読み取り専用: エージェントは 5 分ごとにプルリクエストを読み取ります。Gitea ウィジェットが有効なページにあるときだけで、何ものも変更しません。サーバーのアドレスとアクセストークンを貼り付けてください。トークンは書き込み専用で、このコンピューターに留まり、そのサーバーだけに送られ、スマートフォンやログには送られません。手順: docs/GITEA.md。",
      "s.gitea.host": "サーバーアドレス",
      "s.gitea.token": "アクセストークン",
      "s.gitea.removeToken": "保存済みのトークンを削除",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "設定 › 接続 で Gitea をオンにしてください"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "自分の Gitea サーバー、GitLab.com、または自分の GitLab サーバーからのレビュー依頼、CI 付きのプル／マージリクエスト、通知または To-Do（読み取り専用。アクセストークンが必要です。docs/GITEA.md または docs/GITLAB.md を参照）。"
    }
  },
  "ko": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea 연결 (Gitea 위젯용)",
      "s.gitea.hint": "읽기 전용: 에이전트는 5분마다 풀 요청을 읽으며, Gitea 위젯이 켜진 페이지에 있을 때만 읽고 무엇도 바꾸지 않습니다. 서버 주소와 액세스 토큰을 붙여 넣으세요. 토큰은 쓰기 전용이라 이 컴퓨터에 남고 그 서버로만 전송되며, 휴대폰이나 로그로는 절대 전송되지 않습니다. 단계별 안내: docs/GITEA.md.",
      "s.gitea.host": "서버 주소",
      "s.gitea.token": "액세스 토큰",
      "s.gitea.removeToken": "저장된 토큰 삭제",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "설정 › 연결에서 Gitea를 켜세요"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "내 Gitea 서버, GitLab.com 또는 내 GitLab 서버의 리뷰 요청, CI가 포함된 내 풀/머지 리퀘스트, 알림 또는 할 일 (읽기 전용, 액세스 토큰 필요, docs/GITEA.md 또는 docs/GITLAB.md 참조)."
    }
  },
  "id": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Sambungkan Gitea (untuk widget Gitea)",
      "s.gitea.hint": "Hanya baca: agen membaca pull request Anda setiap 5 menit, hanya selama widget Gitea ada di halaman yang aktif, dan tidak pernah mengubah apa pun. Tempelkan alamat server dan token akses: token hanya dapat ditulis, tetap di komputer ini dan hanya dikirim ke server itu, tidak pernah ke ponsel atau log. Langkah demi langkah: docs/GITEA.md.",
      "s.gitea.host": "Alamat server",
      "s.gitea.token": "Token akses",
      "s.gitea.removeToken": "Hapus token tersimpan",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Aktifkan Gitea di Pengaturan › Koneksi"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Permintaan review, pull atau merge request Anda beserta CI, serta notifikasi atau to-do dari server Gitea Anda sendiri, GitLab.com, atau server GitLab Anda sendiri (hanya baca; perlu token akses, lihat docs/GITEA.md atau docs/GITLAB.md)."
    }
  },
  "th": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "เชื่อมต่อ Gitea (สำหรับวิดเจ็ต Gitea)",
      "s.gitea.hint": "อ่านอย่างเดียว: เอเจนต์อ่าน pull request ของคุณทุก ๆ 5 นาที เฉพาะเมื่อมีวิดเจ็ต Gitea อยู่บนหน้าที่เปิดใช้งาน และไม่เปลี่ยนแปลงอะไรเลย วางที่อยู่ของเซิร์ฟเวอร์และโทเค็นการเข้าถึง โทเค็นเขียนได้อย่างเดียว อยู่บนคอมพิวเตอร์เครื่องนี้ และส่งไปยังเซิร์ฟเวอร์นั้นเท่านั้น ไม่ส่งไปยังโทรศัพท์หรือบันทึกเลย ทีละขั้นตอน: docs/GITEA.md",
      "s.gitea.host": "ที่อยู่เซิร์ฟเวอร์",
      "s.gitea.token": "โทเค็นการเข้าถึง",
      "s.gitea.removeToken": "ลบโทเค็นที่บันทึกไว้",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "เปิด Gitea ใน การตั้งค่า › การเชื่อมต่อ"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "คำขอรีวิว pull หรือ merge request ของคุณพร้อม CI และการแจ้งเตือนหรือสิ่งที่ต้องทำจากเซิร์ฟเวอร์ Gitea ของคุณเอง GitLab.com หรือเซิร์ฟเวอร์ GitLab ของคุณเอง (อ่านอย่างเดียว ต้องใช้โทเค็นการเข้าถึง ดู docs/GITEA.md หรือ docs/GITLAB.md)"
    }
  },
  "uk": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Підключити Gitea (для віджета Gitea)",
      "s.gitea.hint": "Лише читання: агент читає ваші pull request'и кожні 5 хвилин, тільки поки віджет Gitea увімкнено на активній сторінці, і нічого не змінює. Вставте адресу сервера й токен доступу: токен можна лише записати, він лишається на цьому комп'ютері й іде лише на той сервер, ніколи на телефон і не в журнал. Крок за кроком: docs/GITEA.md.",
      "s.gitea.host": "Адреса сервера",
      "s.gitea.token": "Токен доступу",
      "s.gitea.removeToken": "Видалити збережений токен",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Увімкніть Gitea в Налаштування › Підключення"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Запити на рев'ю, ваші pull або merge request'и з CI, а також сповіщення чи завдання з вашого сервера Gitea, GitLab.com або вашого сервера GitLab (лише читання; потрібен токен доступу, див. docs/GITEA.md або docs/GITLAB.md)."
    }
  },
  "hi": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Gitea जोड़ें (Gitea विजेट के लिए)",
      "s.gitea.hint": "केवल पढ़ने के लिए: एजेंट हर 5 मिनट में आपके pull requests पढ़ता है, केवल तभी जब कोई Gitea विजेट सक्षम पृष्ठ पर हो, और कुछ भी नहीं बदलता। सर्वर का पता और एक एक्सेस टोकन चिपकाएँ: टोकन केवल लिखा जा सकता है, यह इस कंप्यूटर पर रहता है और केवल उसी सर्वर को जाता है, कभी फ़ोन या लॉग में नहीं। चरण-दर-चरण: docs/GITEA.md.",
      "s.gitea.host": "सर्वर पता",
      "s.gitea.token": "एक्सेस टोकन",
      "s.gitea.removeToken": "सहेजा गया टोकन हटाएँ",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "सेटिंग्स › कनेक्शन में Gitea चालू करें"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "आपके अपने Gitea सर्वर, GitLab.com या आपके अपने GitLab सर्वर से समीक्षा अनुरोध, CI के साथ आपके पुल या मर्ज अनुरोध, और सूचनाएँ या करने योग्य काम (केवल पढ़ने के लिए; एक्सेस टोकन चाहिए, docs/GITEA.md या docs/GITLAB.md देखें)।"
    }
  },
  "cs": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "Připojit Gitea (pro widget Gitea)",
      "s.gitea.hint": "Jen pro čtení: agent přečte vaše pull requesty každých 5 minut, jen když je widget Gitea na zapnuté stránce, a nikdy nic nemění. Vložte adresu serveru a přístupový token: token lze jen zapsat, zůstává na tomto počítači a jde jen na tento server, nikdy do telefonu ani do deníku. Krok za krokem: docs/GITEA.md.",
      "s.gitea.host": "Adresa serveru",
      "s.gitea.token": "Přístupový token",
      "s.gitea.removeToken": "Odebrat uložený token",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Zapněte Gitea v Nastavení › Připojení"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "Žádosti o review, vaše pull nebo merge requesty s CI a oznámení nebo úkoly z vašeho serveru Gitea, GitLab.com nebo vašeho serveru GitLab (jen pro čtení; vyžaduje přístupový token, viz docs/GITEA.md nebo docs/GITLAB.md)."
    }
  },
  "ar": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "الاتصال بـ Gitea (لعنصر Gitea)",
      "s.gitea.hint": "قراءة فقط: يقرأ الوكيل طلبات السحب الخاصة بك كل 5 دقائق، فقط عندما يكون عنصر Gitea في صفحة مفعّلة، ولا يغيّر أي شيء. الصق عنوان الخادم ورمز وصول: الرمز للكتابة فقط، يبقى على هذا الحاسوب ولا يذهب إلا إلى ذلك الخادم، لا إلى الهاتف ولا إلى السجل. خطوة بخطوة: docs/GITEA.md.",
      "s.gitea.host": "عنوان الخادم",
      "s.gitea.token": "رمز الوصول",
      "s.gitea.removeToken": "إزالة الرمز المحفوظ",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "فعّل Gitea من الإعدادات › الاتصالات"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "طلبات المراجعة، وطلبات السحب أو الدمج الخاصة بك مع حالة CI، والإشعارات أو المهام من خادم Gitea الخاص بك أو GitLab.com أو خادم GitLab الخاص بك (للقراءة فقط؛ يتطلب رمز وصول، راجع docs/GITEA.md أو docs/GITLAB.md)."
    }
  },
  "fa": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "اتصال Gitea (برای ویجت Gitea)",
      "s.gitea.hint": "فقط‌خواندنی: ایجنت هر ۵ دقیقه درخواست‌های ادغام شما را می‌خواند، فقط تا وقتی ویجت Gitea روی یک صفحه فعال است، و هرگز چیزی را تغییر نمی‌دهد. نشانی سرور و یک توکن دسترسی را بچسبانید: توکن فقط‌نوشتنی است، روی همین رایانه می‌ماند و فقط به همان سرور می‌رود، هرگز به گوشی یا گزارش‌ها. راهنمای گام‌به‌گام: docs/GITEA.md.",
      "s.gitea.host": "نشانی سرور",
      "s.gitea.token": "توکن دسترسی",
      "s.gitea.removeToken": "حذف توکن ذخیره‌شده",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "Gitea را در تنظیمات › اتصال‌ها روشن کنید"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "درخواست‌های بازبینی، درخواست‌های pull یا ادغام شما با وضعیت CI، و اعلان‌ها یا کارهای انجام‌نشده از سرور Gitea خودتان، GitLab.com یا سرور GitLab خودتان (فقط خواندنی؛ به توکن دسترسی نیاز دارد، docs/GITEA.md یا docs/GITLAB.md را ببینید)."
    }
  },
  "zh-Hant": {
    "strings": {
      "s.gitea.title": "Gitea",
      "s.gitea.enable": "連線 Gitea（用於 Gitea 小工具）",
      "s.gitea.hint": "僅供讀取：代理每 5 分鐘讀取一次你的 pull request，只有在已啟用的頁面上有 Gitea 小工具時才會讀取，而且不會變更任何內容。貼上伺服器位址與存取權杖：權杖只能寫入，會留在這部電腦上，只會傳送到該伺服器，絕不會傳送到手機或寫入記錄。分步說明：docs/GITEA.md。",
      "s.gitea.host": "伺服器位址",
      "s.gitea.token": "存取權杖",
      "s.gitea.removeToken": "移除已儲存的權杖",
      "w.gitea.title": "Gitea",
      "w.gitea.turnOn": "請在 設定 › 連線 中開啟 Gitea"
    },
    "catalog": {
      "Gitea": "Gitea",
      "Review requests, your pull or merge requests with CI, and notifications or to-dos from your own Gitea server, GitLab.com or your own GitLab server (read-only; needs an access token, see docs/GITEA.md or docs/GITLAB.md).": "來自你自己的 Gitea 伺服器、GitLab.com 或你自己的 GitLab 伺服器的審查請求、附 CI 狀態的拉取／合併請求，以及通知或待辦事項（唯讀；需要存取權杖，請參閱 docs/GITEA.md 或 docs/GITLAB.md）。"
    }
  }
}));

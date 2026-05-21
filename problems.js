const problemTemplates = [
    // --- Typ: User Management (Zarządzanie Użytkownikami) ---
    {
        type: "user-management", category: "Konto", title: "Reset hasła użytkownika",
        description: "Użytkownik [USER_NAME] zapomniał hasła do swojego konta i prosi o jego zresetowanie.",
        solution: ["reset-password"],
        requiredAction: { type: "reset-password" }
    },
    {
        type: "user-management", category: "Konto", title: "Odblokowanie konta",
        description: "Konto użytkownika [USER_NAME] zostało zablokowane po wielokrotnych próbach błędnego logowania. Proszę o odblokowanie.",
        solution: ["unlock-account"],
        requiredAction: { type: "unlock-account" }
    },
    {
        type: "user-management", category: "Konto", title: "Problem z weryfikacją 2FA",
        description: "Użytkownik [USER_NAME] ma problem z zalogowaniem się przy użyciu uwierzytelniania dwuskładnikowego (2FA). Prosi o pomoc.",
        solution: ["verify-2fa"],
        requiredAction: { type: "verify-2fa" }
    },
    {
        type: "user-management", category: "Uprawnienia", title: "Brak dostępu do aplikacji",
        description: "Użytkownik [USER_NAME] zgłasza, że nie ma dostępu do aplikacji [TARGET_APP], która jest mu niezbędna do pracy. Proszę o pilne nadanie uprawnień.",
        solution: ["add-app-permission"],
        requiredAction: { type: "add-app-permission", target: "[TARGET_APP]" }
    },
    {
        type: "user-management", category: "Uprawnienia", title: "Prośba o dostęp do pokoju",
        description: "Pracownik [USER_NAME] prosi o nadanie dostępu do pokoju [TARGET_ROOM] w związku z nowymi obowiązkami.",
        solution: ["add-room-access"],
        requiredAction: { type: "add-room-access", target: "[TARGET_ROOM]" }
    },
    {
        type: "user-management", category: "Uprawnienia", title: "Dodanie do grupy bezpieczeństwa",
        description: "Prośba o dodanie użytkownika [USER_NAME] do grupy bezpieczeństwa '[GROUP_NAME]', aby uzyskał dostęp do zasobów działu.",
        solution: ["add-to-security-group"],
        requiredAction: { type: "add-to-group", target: "[GROUP_NAME]" }
    },
    {
        type: "user-management", category: "Uprawnienia", title: "Odebranie dostępu do SharePointa",
        description: "Po zmianie projektu, użytkownikowi [USER_NAME] należy odebrać dostęp do witryny SharePoint '[SHAREPOINT_SITE]'.",
        solution: ["remove-sharepoint-access"],
        requiredAction: { type: "remove-app-permission", target: "SharePoint" }
    },
    {
        type: "user-management", category: "Onboarding", title: "Tworzenie nowego konta użytkownika",
        description: "Nowy pracownik, [NEW_USER_NAME], dołącza do działu [DEPARTMENT]. Proszę o utworzenie dla niego konta w systemie.",
        solution: ["create-ad-account"],
        requiredAction: null
    },
    {
        type: "user-management", category: "Offboarding", title: "Dezaktywacja konta odchodzącego pracownika",
        description: "Pracownik [USER_NAME] kończy pracę w firmie. Proszę o dezaktywację jego konta i archiwizację danych.",
        solution: ["disable-ad-account", "archive-mailbox"],
        requiredAction: null
    },

    // --- Typ: Software (Oprogramowanie) ---
    {
        type: "software", category: "Aplikacje biurowe", title: "Outlook się nie uruchamia",
        description: "Użytkownik [USER_NAME] zgłasza, że program Outlook zamyka się zaraz po uruchomieniu. Prosi o pilną naprawę.",
        solution: ["outlook-safe-mode", "repair-office-installation"],
        requiredAction: null
    },
    {
        type: "software", category: "Aplikacje biurowe", title: "Problem z synchronizacją OneDrive",
        description: "Pliki na komputerze użytkownika [USER_NAME] nie synchronizują się poprawnie z chmurą OneDrive. Ikona pokazuje błąd.",
        solution: ["reset-onedrive-sync", "check-onedrive-storage"],
        requiredAction: null
    },
    {
        type: "software", category: "Komunikatory", title: "Reinstalacja Microsoft Teams",
        description: "Aplikacja Microsoft Teams u użytkownika [USER_NAME] ciągle się zawiesza. Prośba o reinstalację.",
        solution: ["reinstall-app"],
        requiredAction: { type: "reinstall-app", target: "Microsoft Teams" }
    },
    {
        type: "software", category: "System Operacyjny", title: "Diagnostyka błędów Windows Update",
        description: "System Windows na komputerze [USER_NAME] nie może zainstalować najnowszych aktualizacji, pokazując błąd 0x80070002.",
        solution: ["run-windows-update-troubleshooter", "clear-software-distribution-folder"],
        requiredAction: null
    },
    {
        type: "software", category: "Bezpieczeństwo", title: "Aktualizacja definicji antywirusa",
        description: "System antywirusowy na komputerze [USER_NAME] zgłasza, że definicje wirusów są przestarzałe.",
        solution: ["force-antivirus-update"],
        requiredAction: null
    },
    {
        type: "software", category: "Przeglądarki", title: "Czyszczenie cache przeglądarki",
        description: "Firmowa aplikacja webowa nie wyświetla się poprawnie u [USER_NAME]. Podejrzenie problemu z przestarzałymi danymi w przeglądarce.",
        solution: ["clear-browser-cache"],
        requiredAction: null
    },

    // --- Typ: Hardware (Sprzęt) ---
    {
        type: "hardware", category: "Drukarki", title: "Problem z drukarką sieciową",
        description: "Użytkownik [USER_NAME] nie może wydrukować dokumentów. Drukarka [PRINTER_MODEL] nie odpowiada.",
        solution: ["restart-printer-spooler", "check-printer-connection"],
        requiredAction: null
    },
    {
        type: "hardware", category: "Drukarki", title: "Instalacja sterownika drukarki",
        description: "Nowa drukarka [PRINTER_MODEL] została podłączona do komputera [USER_NAME], ale wymaga instalacji sterowników.",
        solution: ["install-printer-driver"],
        requiredAction: null
    },
    {
        type: "hardware", category: "Stacje robocze", title: "Drugi monitor nie jest wykrywany",
        description: "Po podłączeniu drugiego monitora do stacji [USER_NAME], system go nie wykrywa. Użytkownik sprawdził kable.",
        solution: ["update-graphics-driver", "detect-displays-settings"],
        requiredAction: null
    },
    {
        type: "hardware", category: "Stacje robocze", title: "Diagnostyka wolnego działania komputera",
        description: "Komputer użytkownika [USER_NAME] działa bardzo wolno, aplikacje otwierają się z opóźnieniem.",
        solution: ["disk-cleanup", "check-startup-programs", "scan-for-malware"],
        requiredAction: null
    },
    {
        type: "hardware", category: "Stacje robocze", title: "Aktualizacja BIOS-u komputera",
        description: "Komputer [USER_NAME] wymaga pilnej aktualizacji BIOS-u w celu poprawy stabilności i bezpieczeństwa.",
        solution: ["perform-bios-update"],
        requiredAction: null
    },
    {
        type: "hardware", category: "Urządzenia peryferyjne", title: "Diagnostyka problemów z kamerą internetową",
        description: "Kamera internetowa w laptopie [USER_NAME] nie działa podczas spotkań w Teams. Obraz jest czarny.",
        solution: ["check-camera-privacy-settings", "reinstall-camera-driver"],
        requiredAction: null
    },

    // --- Typ: Network (Sieć) ---
    {
        type: "network", category: "Łączność", title: "Brak dostępu do internetu",
        description: "Użytkownik [USER_NAME] zgłasza całkowity brak dostępu do internetu na swoim stanowisku.",
        solution: ["ipconfig-release-renew", "check-patch-panel"],
        requiredAction: null
    },
    {
        type: "network", category: "VPN", title: "Naprawa problemu z połączeniem VPN",
        description: "Użytkownik [USER_NAME] pracujący zdalnie nie może połączyć się z firmową siecią VPN, błąd 809.",
        solution: ["reinstall-vpn-client", "check-vpn-firewall-ports"],
        requiredAction: null
    },
    {
        type: "network", category: "Zasoby sieciowe", title: "Mapowanie dysku sieciowego",
        description: "Prośba o zmapowanie dysku sieciowego '[SHARE_PATH]' jako dysk Z: na komputerze użytkownika [USER_NAME].",
        solution: ["map-network-drive"],
        requiredAction: null
    },
    {
        type: "network", category: "Zasoby sieciowe", title: "Problem z dostępem do NAS",
        description: "Użytkownik [USER_NAME] nie może uzyskać dostępu do serwera NAS w celu pobrania archiwów.",
        solution: ["check-nas-permissions", "verify-nas-ip-address"],
        requiredAction: null
    },
    {
        type: "network", category: "Infrastruktura", title: "Diagnostyka problemów z siecią LAN",
        description: "W całym biurze [OFFICE_LOCATION] występują przerwy w dostępie do sieci. Podejrzenie problemu ze switchem.",
        solution: ["restart-network-switch"],
        requiredAction: null
    },
    {
        type: "network", category: "Dostęp zdalny", title: "Naprawa problemów z RDP",
        description: "Użytkownik [USER_NAME] nie może połączyć się ze swoim komputerem biurowym przez RDP.",
        solution: ["check-rdp-port-forwarding", "verify-remote-desktop-enabled"],
        requiredAction: null
    },

    // --- Typ: Server & Infrastructure (Serwery i Infrastruktura) ---
    {
        type: "server", category: "Usługi", title: "Restart usługi na serwerze",
        description: "Aplikacja biznesowa przestała odpowiadać. Wymagany jest restart usługi '[SERVICE_NAME]' na serwerze [SERVER_NAME].",
        solution: ["restart-server-service"],
        requiredAction: null
    },
    {
        type: "server", category: "Backup", title: "Przywracanie plików z backupu",
        description: "Użytkownik [USER_NAME] przypadkowo usunął ważny folder '[FOLDER_NAME]' z dysku sieciowego. Prośba o przywrócenie z wczorajszej kopii zapasowej.",
        solution: ["restore-files-from-backup"],
        requiredAction: null
    },
    {
        type: "server", category: "Wirtualizacja", title: "Rozszerzenie przestrzeni dyskowej VM",
        description: "Maszyna wirtualna [VM_NAME] ma mało miejsca na dysku C:. Prośba o rozszerzenie dysku o 50 GB.",
        solution: ["expand-vm-disk-space"],
        requiredAction: null
    },
    {
        type: "server", category: "Wirtualizacja", title: "Restart maszyny wirtualnej",
        description: "Serwer deweloperski [VM_NAME] przestał odpowiadać na ping. Proszę o twardy restart maszyny wirtualnej.",
        solution: ["restart-virtual-machine"],
        requiredAction: null
    },
    {
        type: "server", category: "Monitoring", title: "Weryfikacja logów systemowych",
        description: "Na serwerze [SERVER_NAME] pojawiają się cykliczne błędy. Proszę o analizę logów systemowych w poszukiwaniu przyczyny.",
        solution: ["analyze-system-logs"],
        requiredAction: null
    },
    {
        type: "server", category: "Bezpieczeństwo", title: "Zgłoszenie incydentu bezpieczeństwa",
        description: "Użytkownik [USER_NAME] otrzymał podejrzanego maila z załącznikiem i go otworzył. Proszę o natychmiastowe zbadanie sprawy i zablokowanie konta w razie potrzeby.",
        solution: ["isolate-machine-from-network", "block-user-account-incident"],
        requiredAction: null
    }
];
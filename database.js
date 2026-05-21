const USERS = [
    // --- Sprzedaż (10) ---
    {
        id: "jkowalski", name: "Jan Kowalski", department: "Sprzedaż", ipAddress: "192.168.1.101", desktopId: "DESKTOP-SPR-1101", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "kwisniewski", name: "Krzysztof Wiśniewski", department: "Sprzedaż", ipAddress: "192.168.1.102", desktopId: "DESKTOP-SPR-1102", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "akowalczyk", name: "Andrzej Kowalczyk", department: "Sprzedaż", ipAddress: "192.168.1.103", desktopId: "DESKTOP-SPR-1103", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office"], rooms: ["B101"] }
    },
    {
        id: "mwozniak", name: "Monika Woźniak", department: "Sprzedaż", ipAddress: "192.168.1.104", desktopId: "DESKTOP-SPR-1104", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "pmazur", name: "Paweł Mazur", department: "Sprzedaż", ipAddress: "192.168.1.105", desktopId: "DESKTOP-SPR-1105", status: "Zablokowane", groups: ["Pracownicy"],
        permissions: { apps: ["Salesforce", "MS Office"], rooms: ["B101"] }
    },
    {
        id: "kkrawczyk", name: "Katarzyna Krawczyk", department: "Sprzedaż", ipAddress: "192.168.1.106", desktopId: "DESKTOP-SPR-1106", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "mgrabowski", name: "Marek Grabowski", department: "Sprzedaż", ipAddress: "192.168.1.107", desktopId: "DESKTOP-SPR-1107", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["MS Office"], rooms: ["B101"] }
    },
    {
        id: "jpiotrowski", name: "Jakub Piotrowski", department: "Sprzedaż", ipAddress: "192.168.1.108", desktopId: "DESKTOP-SPR-1108", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "adabrowska", name: "Anna Dąbrowska", department: "Sprzedaż", ipAddress: "192.168.1.109", desktopId: "DESKTOP-SPR-1109", status: "Aktywne", groups: ["Pracownicy", "Sprzedaz-All"],
        permissions: { apps: ["Salesforce", "MS Office", "Slack"], rooms: ["B101", "Konferencyjna-Sprzedaz"] }
    },
    {
        id: "zajac", name: "Zuzanna Zając", department: "Sprzedaż", ipAddress: "192.168.1.110", desktopId: "DESKTOP-SPR-1110", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Salesforce", "MS Office"], rooms: ["B101"] }
    },

    // --- Marketing (8) ---
    {
        id: "anowak", name: "Anna Nowak", department: "Marketing", ipAddress: "192.168.2.105", desktopId: "DESKTOP-MKT-2105", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Adobe Creative Cloud", "Google Analytics", "MS Office", "Slack", "Figma"], rooms: ["C205", "Studio-Graficzne"] }
    },
    {
        id: "djankowska", name: "Daria Jankowska", department: "Marketing", ipAddress: "192.168.2.108", desktopId: "DESKTOP-MKT-2108", status: "Zablokowane", groups: ["Pracownicy"],
        permissions: { apps: ["Adobe Creative Cloud", "MS Office", "Slack"], rooms: ["C205"] }
    },
    {
        id: "sbaran", name: "Szymon Baran", department: "Marketing", ipAddress: "192.168.2.111", desktopId: "DESKTOP-MKT-2111", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Google Analytics", "MS Office", "Slack"], rooms: ["C205"] }
    },
    {
        id: "owitkowska", name: "Olga Witkowska", department: "Marketing", ipAddress: "192.168.2.112", desktopId: "DESKTOP-MKT-2112", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Adobe Creative Cloud", "MS Office", "Slack", "Figma"], rooms: ["C205", "Studio-Graficzne"] }
    },
    {
        id: "msikora", name: "Maciej Sikora", department: "Marketing", ipAddress: "192.168.2.113", desktopId: "DESKTOP-MKT-2113", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Adobe Creative Cloud", "Google Analytics", "MS Office", "Slack"], rooms: ["C205"] }
    },
    {
        id: "jwalczak", name: "Julia Walczak", department: "Marketing", ipAddress: "192.168.2.114", desktopId: "DESKTOP-MKT-2114", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Figma", "MS Office", "Slack"], rooms: ["C205"] }
    },
    {
        id: "kstepien", name: "Karol Stępień", department: "Marketing", ipAddress: "192.168.2.115", desktopId: "DESKTOP-MKT-2115", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Google Analytics", "MS Office"], rooms: ["C205"] }
    },
    {
        id: "arutkowska", name: "Alicja Rutkowska", department: "Marketing", ipAddress: "192.168.2.116", desktopId: "DESKTOP-MKT-2116", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Adobe Creative Cloud", "Figma", "MS Office", "Slack"], rooms: ["C205", "Studio-Graficzne"] }
    },

    // --- IT (7) ---
    {
        id: "pwolski", name: "Piotr Wolski", department: "IT", ipAddress: "192.168.0.10", desktopId: "DESKTOP-IT-0010", status: "Aktywne", groups: ["Pracownicy", "Administratorzy"],
        permissions: { apps: ["Azure Portal", "Jira", "MS Office", "Slack", "System Magazynowy", "System Finansowy"], rooms: ["A101", "Serwerownia", "Magazyn IT"] }
    },
    {
        id: "tkaczmarek", name: "Tomasz Kaczmarek", department: "IT", ipAddress: "192.168.0.12", desktopId: "DESKTOP-IT-0012", status: "Aktywne", groups: ["Pracownicy", "Administratorzy"],
        permissions: { apps: ["Azure Portal", "Jira", "MS Office", "Slack"], rooms: ["A101", "Serwerownia"] }
    },
    {
        id: "imichalska", name: "Izabela Michalska", department: "IT", ipAddress: "192.168.0.14", desktopId: "DESKTOP-IT-0014", status: "Aktywne", groups: ["Pracownicy", "Helpdesk"],
        permissions: { apps: ["Jira", "MS Office", "Slack", "Zendesk"], rooms: ["A101"] }
    },
    {
        id: "dostrowski", name: "Daniel Ostrowski", department: "IT", ipAddress: "192.168.0.15", desktopId: "DESKTOP-IT-0015", status: "Aktywne", groups: ["Pracownicy", "Helpdesk"],
        permissions: { apps: ["Jira", "MS Office", "Slack", "Zendesk"], rooms: ["A101"] }
    },
    {
        id: "wzielinski", name: "Wiktor Zieliński", department: "IT", ipAddress: "192.168.0.18", desktopId: "DESKTOP-IT-0018", status: "Aktywne", groups: ["Pracownicy", "DevOps"],
        permissions: { apps: ["Azure Portal", "Jira", "MS Office", "Slack"], rooms: ["A101", "Serwerownia"] }
    },
    {
        id: "pnowicki", name: "Patryk Nowicki", department: "IT", ipAddress: "192.168.0.21", desktopId: "DESKTOP-IT-0021", status: "Zablokowane", groups: ["Pracownicy", "Helpdesk"],
        permissions: { apps: ["Jira", "MS Office", "Slack"], rooms: ["A101"] }
    },
    {
        id: "kszymanski", name: "Kamil Szymański", department: "IT", ipAddress: "192.168.0.22", desktopId: "DESKTOP-IT-0022", status: "Aktywne", groups: ["Pracownicy", "Sieciowcy"],
        permissions: { apps: ["Azure Portal", "Jira", "MS Office", "Slack"], rooms: ["A101", "Serwerownia"] }
    },

    // --- HR (5) ---
    {
        id: "mzalewska", name: "Maria Zalewska", department: "HR", ipAddress: "192.168.3.112", desktopId: "DESKTOP-HR-3112", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Kadrowy", "MS Office", "Slack"], rooms: ["D301", "Sala-Rekrutacyjna"] }
    },
    {
        id: "zpiotrowska", name: "Zofia Piotrowska", department: "HR", ipAddress: "192.168.3.114", desktopId: "DESKTOP-HR-3114", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Kadrowy", "MS Office", "Slack"], rooms: ["D301"] }
    },
    {
        id: "rjaworski", name: "Rafał Jaworski", department: "HR", ipAddress: "192.168.3.115", desktopId: "DESKTOP-HR-3115", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Kadrowy", "MS Office"], rooms: ["D301"] }
    },
    {
        id: "emarciniak", name: "Ewelina Marciniak", department: "HR", ipAddress: "192.168.3.116", desktopId: "DESKTOP-HR-3116", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Kadrowy", "MS Office", "Slack"], rooms: ["D301", "Sala-Rekrutacyjna"] }
    },
    {
        id: "burbanska", name: "Barbara Urbańska", department: "HR", ipAddress: "192.168.3.117", desktopId: "DESKTOP-HR-3117", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Kadrowy", "MS Office", "Slack"], rooms: ["D301"] }
    },

    // --- Logistyka (5) ---
    {
        id: "rszymanski", name: "Robert Szymański", department: "Logistyka", ipAddress: "192.168.4.55", desktopId: "DESKTOP-LOG-4055", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Magazynowy", "MS Office"], rooms: ["Magazyn-Glowny", "Biuro-Logistyki"] }
    },
    {
        id: "ggrabowski", name: "Grzegorz Grabowski", department: "Logistyka", ipAddress: "192.168.4.59", desktopId: "DESKTOP-LOG-4059", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Magazynowy", "MS Office"], rooms: ["Magazyn-Glowny"] }
    },
    {
        id: "dkozlowski", name: "Damian Kozłowski", department: "Logistyka", ipAddress: "192.168.4.60", desktopId: "DESKTOP-LOG-4060", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Magazynowy", "MS Office", "Slack"], rooms: ["Magazyn-Glowny", "Biuro-Logistyki"] }
    },
    {
        id: "pwasilewska", name: "Paulina Wasilewska", department: "Logistyka", ipAddress: "192.168.4.61", desktopId: "DESKTOP-LOG-4061", status: "Zablokowane", groups: ["Pracownicy"],
        permissions: { apps: ["System Magazynowy", "MS Office"], rooms: ["Magazyn-Glowny"] }
    },
    {
        id: "mczarnecki", name: "Mateusz Czarnecki", department: "Logistyka", ipAddress: "192.168.4.62", desktopId: "DESKTOP-LOG-4062", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Magazynowy", "MS Office"], rooms: ["Magazyn-Glowny", "Biuro-Logistyki"] }
    },

    // --- Finanse (5) ---
    {
        id: "bwojcik", name: "Beata Wójcik", department: "Finanse", ipAddress: "192.168.5.25", desktopId: "DESKTOP-FIN-5025", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Finansowy", "MS Office", "Slack"], rooms: ["E401"] }
    },
    {
        id: "nlewandowska", name: "Natalia Lewandowska", department: "Finanse", ipAddress: "192.168.5.29", desktopId: "DESKTOP-FIN-5029", status: "Zablokowane", groups: ["Pracownicy"],
        permissions: { apps: ["System Finansowy", "MS Office"], rooms: ["E401"] }
    },
    {
        id: "jlis", name: "Jacek Lis", department: "Finanse", ipAddress: "192.168.5.30", desktopId: "DESKTOP-FIN-5030", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Finansowy", "MS Office", "Slack"], rooms: ["E401"] }
    },
    {
        id: "ksosnowska", name: "Kinga Sosnowska", department: "Finanse", ipAddress: "192.168.5.31", desktopId: "DESKTOP-FIN-5031", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["System Finansowy", "MS Office"], rooms: ["E401"] }
    },
    {
        id: "mmalinowski", name: "Michał Malinowski", department: "Finanse", ipAddress: "192.168.5.32", desktopId: "DESKTOP-FIN-5032", status: "Aktywne", groups: ["Pracownicy", "Kierownictwo-Finansow"],
        permissions: { apps: ["System Finansowy", "MS Office", "Slack", "Google Analytics"], rooms: ["E401", "Gabinet-Dyrektora-Finansowego"] }
    },

    // --- Obsługa Klienta (5) ---
    {
        id: "dsobon", name: "Dominika Soboń", department: "Obsługa Klienta", ipAddress: "192.168.6.10", desktopId: "DESKTOP-OK-6010", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Zendesk", "MS Office", "Slack"], rooms: ["F100"] }
    },
    {
        id: "tmichalak", name: "Tymoteusz Michalak", department: "Obsługa Klienta", ipAddress: "192.168.6.11", desktopId: "DESKTOP-OK-6011", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Zendesk", "MS Office", "Slack"], rooms: ["F100"] }
    },
    {
        id: "wciszek", name: "Weronika Ciszek", department: "Obsługa Klienta", ipAddress: "192.168.6.12", desktopId: "DESKTOP-OK-6012", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Zendesk", "MS Office"], rooms: ["F100"] }
    },
    {
        id: "bbrzezinski", name: "Bartosz Brzeziński", department: "Obsługa Klienta", ipAddress: "192.168.6.13", desktopId: "DESKTOP-OK-6013", status: "Zablokowane", groups: ["Pracownicy"],
        permissions: { apps: ["Zendesk", "MS Office"], rooms: ["F100"] }
    },
    {
        id: "kchmielewska", name: "Karolina Chmielewska", department: "Obsługa Klienta", ipAddress: "192.168.6.14", desktopId: "DESKTOP-OK-6014", status: "Aktywne", groups: ["Pracownicy"],
        permissions: { apps: ["Zendesk", "MS Office", "Slack"], rooms: ["F100"] }
    },

    // --- Zarząd (5) ---
    {
        id: "aduda", name: "Adam Duda", department: "Zarząd", ipAddress: "192.168.100.1", desktopId: "DESKTOP-ZAR-0001", status: "Aktywne", groups: ["Pracownicy", "Zarzad"],
        permissions: { apps: ["MS Office", "Slack", "Salesforce", "Google Analytics", "System Finansowy"], rooms: ["Gabinet-Prezesa", "Sala-Konferencyjna-Zarzadu"] }
    },
    {
        id: "ejablonska", name: "Elżbieta Jabłońska", department: "Zarząd", ipAddress: "192.168.100.2", desktopId: "DESKTOP-ZAR-0002", status: "Aktywne", groups: ["Pracownicy", "Zarzad"],
        permissions: { apps: ["MS Office", "Slack", "Salesforce", "Google Analytics"], rooms: ["Gabinet-VPrezesa", "Sala-Konferencyjna-Zarzadu"] }
    },
    {
        id: "pkrzyzanowski", name: "Piotr Krzyżanowski", department: "Zarząd", ipAddress: "192.168.100.3", desktopId: "DESKTOP-ZAR-0003", status: "Aktywne", groups: ["Pracownicy", "Zarzad"],
        permissions: { apps: ["MS Office", "Slack", "Azure Portal", "Jira"], rooms: ["Gabinet-CTO", "Sala-Konferencyjna-Zarzadu"] }
    },
    {
        id: "mcieślak", name: "Marta Cieślak", department: "Zarząd", ipAddress: "192.168.100.4", desktopId: "DESKTOP-ZAR-0004", status: "Aktywne", groups: ["Pracownicy", "Zarzad"],
        permissions: { apps: ["MS Office", "Slack", "System Kadrowy"], rooms: ["Gabinet-Dyrektora-HR", "Sala-Konferencyjna-Zarzadu"] }
    },
    {
        id: "wnowakowski", name: "Wojciech Nowakowski", department: "Zarząd", ipAddress: "192.168.100.5", desktopId: "DESKTOP-ZAR-0005", status: "Aktywne", groups: ["Pracownicy", "Zarzad"],
        permissions: { apps: ["MS Office", "Slack", "System Finansowy"], rooms: ["Gabinet-Dyrektora-Finansowego", "Sala-Konferencyjna-Zarzadu"] }
    }
];

const APPLICATIONS = [
    "Salesforce", "MS Office", "Slack", "Adobe Creative Cloud",
    "Google Analytics", "Jira", "Azure Portal", "System Kadrowy",
    "System Magazynowy", "System Finansowy", "Figma", "Zendesk"
];

const ROOMS = [
    "B101", "Konferencyjna-Sprzedaz", "C205", "Studio-Graficzne",
    "A101", "Serwerownia", "Magazyn IT", "D301", "Sala-Rekrutacyjna",
    "Magazyn-Glowny", "Biuro-Logistyki", "E401", "Gabinet-Dyrektora-Finansowego",
    "F100", "Gabinet-Prezesa", "Sala-Konferencyjna-Zarzadu", "Gabinet-VPrezesa",
    "Gabinet-CTO", "Gabinet-Dyrektora-HR"
];
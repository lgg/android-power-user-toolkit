globalThis.ANDROID_CATALOG = {
  "en": [
    {
      "name": "Display, remote desktop & multi-screen",
      "items": [
        {
          "name": "⭐ Recommended — spacedesk",
          "description": "Turns an Android phone/tablet into an extra monitor for a Windows PC over Wi-Fi, LAN or USB, with touch/input support. Great when the **host is Windows**.",
          "source": "[Official site](https://www.spacedesk.net/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=ph.spacedesk.beta)"
        },
        {
          "name": "⭐ Recommended — MagicDesk",
          "description": "Android workstation and multi-display manager. Crucially, it can **move already-running Android tasks between displays**, which can work around vendor desktop modes that intercept ordinary app launches.",
          "source": "[GitHub](https://github.com/mekhontsev/magicdesk)",
          "install": "[GitHub Releases](https://github.com/mekhontsev/magicdesk/releases/latest)"
        },
        {
          "name": "⭐ Recommended — Shizuku",
          "description": "Gives supported apps access to privileged Android system APIs through ADB/root without granting the apps full root. Required for the full feature set of several tools in this repository.",
          "source": "[GitHub](https://github.com/RikkaApps/Shizuku) · [Official docs](https://shizuku.rikka.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api) · [GitHub Releases](https://github.com/RikkaApps/Shizuku/releases)"
        },
        {
          "name": "SuperDisplay",
          "description": "Turns an Android tablet/phone into a high-performance second display or graphics tablet for Windows, with USB/Wi-Fi connectivity and stylus/pressure support on compatible hardware.",
          "source": "[Official site](https://superdisplay.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.kelocube.mirrorclient)"
        },
        {
          "name": "Mirror — Screen Mirroring Manager",
          "description": "Creates Android virtual displays and can stream them through its built-in Sunshine server to Moonlight clients. This is the display/streaming core of our Android-to-Android multi-display setup.",
          "source": "[GitHub](https://github.com/jqssun/android-display-mirror)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.displaymirror) · [GitHub Releases](https://github.com/jqssun/android-display-mirror/releases/latest)"
        },
        {
          "name": "Extend — Display Manager for Android",
          "description": "Manages physical and virtual Android displays, launches apps on a selected display, adjusts display behavior, and provides touch/input tools. Useful companion to Mirror.",
          "source": "[GitHub](https://github.com/jqssun/android-display-extend)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.displayextend) · [GitHub Releases](https://github.com/jqssun/android-display-extend/releases/latest)"
        },
        {
          "name": "Moonlight",
          "description": "Open-source Sunshine/GameStream client. In this toolkit it is used on the **receiver Android device** to view and control the virtual display created on the host Android device.",
          "source": "[GitHub](https://github.com/moonlight-stream/moonlight-android)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.limelight) · [GitHub Releases](https://github.com/moonlight-stream/moonlight-android/releases)"
        },
        {
          "name": "scrcpy",
          "description": "Mirror and control Android from a desktop via USB/Wi-Fi; ADB required, no root.",
          "source": "[GitHub](https://github.com/Genymobile/scrcpy)",
          "install": "[GitHub Releases](https://github.com/Genymobile/scrcpy/releases)"
        },
        {
          "name": "Chrome Remote Desktop",
          "description": "Access your computer from Android; requires host setup and Google account.",
          "source": "[Official site](https://remotedesktop.google.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.google.chromeremotedesktop)"
        }
      ]
    },
    {
      "name": "File transfer & device-to-device utilities",
      "items": [
        {
          "name": "LocalSend",
          "description": "Fast encrypted local file/message transfer between Android, iOS, Windows, macOS and Linux. No cloud account or internet connection is required when devices are on the same LAN. Excellent AirDrop-style utility across mixed platforms.",
          "source": "[GitHub](https://github.com/localsend/localsend) · [Official site](https://localsend.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.localsend.localsend_app)"
        },
        {
          "name": "KDE Connect",
          "description": "Files, notifications, media control and remote input across devices; clipboard behavior varies by Android version.",
          "source": "[GitHub](https://github.com/KDE/kdeconnect-android) · [Official source](https://invent.kde.org/network/kdeconnect-android)",
          "install": "[F-Droid](https://f-droid.org/packages/org.kde.kdeconnect_tp/)"
        },
        {
          "name": "Syncthing-Fork",
          "description": "Continuous P2P folder sync. Use maintained researchxxl fork, not archived nel0x; check battery settings.",
          "source": "[GitHub](https://github.com/researchxxl/syncthing-android)",
          "install": "[F-Droid](https://f-droid.org/packages/com.github.catfriend1.syncthingfork/)"
        },
        {
          "name": "Round Sync",
          "description": "Cloud and local folder sync via rclone. Review credentials and background restrictions; upstream updates are infrequent.",
          "source": "[GitHub](https://github.com/newhinton/Round-Sync) · [Official source](https://roundsync.com/)",
          "install": "[GitHub Releases](https://github.com/newhinton/Round-Sync/releases)"
        }
      ]
    },
    {
      "name": "App stores & package management",
      "items": [
        {
          "name": "⭐ Recommended — Obtainium",
          "description": "Install and update APKs from upstream releases; optional Shizuku integration. Verify source and signing continuity.",
          "source": "[GitHub](https://github.com/ImranR98/Obtainium) · [Official source](https://obtainium.imranr.dev/)",
          "install": "[GitHub Releases](https://github.com/ImranR98/Obtainium/releases)"
        },
        {
          "name": "F-Droid",
          "description": "Free/open-source Android app repository and client. Useful for installing FOSS apps that are unavailable on Google Play and for getting reproducible/community-built packages.",
          "source": "[Official site](https://f-droid.org/) · [client source](https://gitlab.com/fdroid/fdroidclient)",
          "install": "[Official download](https://f-droid.org/)"
        },
        {
          "name": "SAI (Split APKs Installer)",
          "description": "Installs and exports split APK bundles (`.apks`) produced from Android App Bundles, with rooted and rootless install methods. Upstream is maintenance-only, so treat it as a useful legacy/special-purpose tool rather than an actively expanding project.",
          "source": "[GitHub](https://github.com/Aefyr/SAI)",
          "install": "[F-Droid](https://f-droid.org/packages/com.aefyr.sai.fdroid/) · [Google Play](https://play.google.com/store/apps/details?id=com.aefyr.sai)"
        },
        {
          "name": "App Manager",
          "description": "Deep package/app inspection and management: components, permissions, trackers, manifests, APK/APKS/APKM/XAPK install, backups, debloating, logcat and many ADB/root-assisted operations.",
          "source": "[GitHub](https://github.com/MuntashirAkon/AppManager) · [Docs](https://muntashirakon.github.io/AppManager/)",
          "install": "[F-Droid](https://f-droid.org/packages/io.github.muntashirakon.AppManager/) · [GitHub Releases](https://github.com/MuntashirAkon/AppManager/releases)"
        },
        {
          "name": "AppManagerNG",
          "description": "Open-source package manager for Android 5+: inspect permissions, signatures and components, install split APKs, debloat, freeze and back up apps. Supports no-root, Shizuku, ADB and root modes; advanced actions depend on privileges. Full and FLOSS builds available.",
          "source": "[GitHub](https://github.com/SysAdminDoc/AppManagerNG)",
          "install": "[Full APK](https://github.com/SysAdminDoc/AppManagerNG/releases/latest/download/AppManagerNG-reproducible-full-release.apk) · [FLOSS APK](https://github.com/SysAdminDoc/AppManagerNG/releases/latest/download/AppManagerNG-reproducible-floss-release.apk)"
        },
        {
          "name": "Aurora Store",
          "description": "Independent open-source Google Play frontend; not affiliated with Google. API changes can break downloads.",
          "source": "[Official source](https://gitlab.com/AuroraOSS/AuroraStore)",
          "install": "[F-Droid](https://f-droid.org/packages/com.aurora.store/)"
        },
        {
          "name": "Install with Options",
          "description": "Advanced APK installation through Shizuku, including supported test-only and older-target options; verify APK trust.",
          "source": "[GitHub](https://github.com/zacharee/InstallWithOptions)",
          "install": "[GitHub Releases](https://github.com/zacharee/InstallWithOptions/releases)"
        }
      ]
    },
    {
      "name": "System settings & power-user access",
      "items": [
        {
          "name": "⭐ Recommended — Hidden Settings",
          "description": "Opens Android settings screens, activities, diagnostics and manufacturer-specific pages that are difficult or impossible to reach through the normal Settings UI. Also supports shortcuts and some Shizuku/root-assisted actions.",
          "source": "[Official site](https://www.ceyhanapps.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.ceyhan.sets)"
        },
        {
          "name": "⭐ Recommended — Shizuku",
          "description": "Privileged API bridge used by many advanced Android utilities without requiring each app to run as root.",
          "source": "[GitHub](https://github.com/RikkaApps/Shizuku) · [Official docs](https://shizuku.rikka.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api) · [GitHub Releases](https://github.com/RikkaApps/Shizuku/releases)"
        },
        {
          "name": "⭐ Recommended — Chronotif",
          "description": "Privacy-first lgg fork of nagarete/chronotif: notification panel and optional lock screen for Android 11+. Anonymous usage data and automatic update installation are off by default (opt-in). The fork may lag upstream.",
          "source": "[Privacy-first fork](https://github.com/lgg/chronotif)",
          "install": "[Fork releases](https://github.com/lgg/chronotif/releases)"
        },
        {
          "name": "CPU X",
          "description": "Detailed device/system information and diagnostics: SoC/CPU, RAM, cameras, sensors, battery/current/temperature, network-speed monitoring and basic hardware tests.",
          "source": "[Developer site](https://adalve.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.abs.cpu_z_advance)"
        },
        {
          "name": "SetEdit (Settings Database Editor)",
          "description": "Direct editor for Android Settings database tables. Useful for exposing/tweaking values OEM UIs do not surface. **Use carefully:** bad values can break device behavior; SECURE/GLOBAL writes may require ADB-granted permissions or root depending on Android/ROM.",
          "source": "Closed source / official distribution is Google Play",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=by4a.setedit22)"
        },
        {
          "name": "Canta",
          "description": "Debloat Android without full root using Shizuku. Review removal risks and restore options first.",
          "source": "[GitHub](https://github.com/samolego/Canta)",
          "install": "[GitHub Releases](https://github.com/samolego/Canta/releases)"
        },
        {
          "name": "Activity Launcher",
          "description": "Find exposed Android activities and create launcher shortcuts; not every activity is externally accessible.",
          "source": "[GitHub](https://github.com/ActivityLauncher/ActivityLauncher)",
          "install": "[GitHub Releases](https://github.com/ActivityLauncher/ActivityLauncher/releases)"
        },
        {
          "name": "Shelter",
          "description": "App isolation, second instances and freezing using Android work profile; requires work-profile support.",
          "source": "[GitHub](https://github.com/PeterCxy/Shelter) · [Official source](https://gitea.angry.im/PeterCxy/Shelter)",
          "install": "[F-Droid](https://f-droid.org/packages/net.typeblog.shelter/)"
        },
        {
          "name": "SD Maid 2/SE",
          "description": "Storage analysis, leftovers and duplicate cleanup; optional Shizuku/root, some features paid.",
          "source": "[GitHub](https://github.com/d4rken-org/sdmaid-se)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=eu.darken.sdmse)"
        },
        {
          "name": "Hail",
          "description": "Freeze or disable apps using supported Shizuku/root/device-owner modes. May stop notifications.",
          "source": "[GitHub](https://github.com/aistra0528/Hail)",
          "install": "[GitHub Releases](https://github.com/aistra0528/Hail/releases)"
        },
        {
          "name": "Neo Backup",
          "description": "Root-based app/data backup and restore. Verify backups and compatibility before restoring.",
          "source": "[GitHub](https://github.com/NeoApplications/Neo-Backup)",
          "install": "[GitHub Releases](https://github.com/NeoApplications/Neo-Backup/releases)"
        },
        {
          "name": "LibChecker",
          "description": "Inspect app components, native libraries and SDKs; companion to App Manager.",
          "source": "[GitHub](https://github.com/LibChecker/LibChecker)",
          "install": "[GitHub Releases](https://github.com/LibChecker/LibChecker/releases)"
        }
      ]
    },
    {
      "name": "Keyboard, input & remapping",
      "items": [
        {
          "name": "⭐ Recommended — Key Mapper",
          "description": "Open-source Android key/button remapper and automation tool for physical keyboards, mouse buttons, gamepads, volume/side buttons, headsets and on-screen buttons. Supports custom triggers, multi-step actions/macros, constraints and app-specific mappings; Expert Mode can use privileged/system-level access for deeper input handling.",
          "source": "[GitHub](https://github.com/keymapperorg/KeyMapper) · [Official site / docs](https://keymapper.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.sds100.keymapper) · [F-Droid](https://f-droid.org/packages/io.github.sds100.keymapper/) · [GitHub Releases](https://github.com/keymapperorg/KeyMapper/releases)"
        },
        {
          "name": "Pastiera",
          "description": "Modern GPLv3 Android IME focused on physical keyboards. Supports configurable layouts, Cyrillic/translit layouts, JSON import/export, hardware-key shortcuts, layout switching and a capable on-screen keyboard. Useful when you want one IME to handle both physical and soft-keyboard input. Pastiera 0.86 is the final feature release; active development continues as Plektra.",
          "source": "[GitHub](https://github.com/palsoftware/pastiera) · [Official site](https://pastiera.eu/)",
          "install": "[GitHub Releases](https://github.com/palsoftware/pastiera/releases)"
        },
        {
          "name": "Plektra",
          "description": "GPLv3 successor to Pastiera where active development is moving. Worth tracking for modern physical-keyboard IME work; currently much earlier-stage than Pastiera.",
          "source": "[GitHub](https://github.com/pkb-rocks/plektra)",
          "install": "Source / project releases when available"
        },
        {
          "name": "TypeQ25",
          "description": "GPLv3 physical-keyboard IME aimed at QWERTY Android devices such as Unihertz/Zinwa hardware-keyboard phones. Includes modifier/navigation modes, shortcuts, layout editing and multi-language input.",
          "source": "[GitHub](https://github.com/sriharshaKanukuntla/TypeQ25)",
          "install": "[GitHub Releases](https://github.com/sriharshaKanukuntla/TypeQ25/releases)"
        },
        {
          "name": "KeymapKit",
          "description": "System-level physical keyboard layout provider: adds Android hardware-keyboard layouts via KCM without becoming an IME, requiring root, Accessibility or a background service. Good when Android is simply missing the layout you need.",
          "source": "[GitHub](https://github.com/mahmutaunal/KeymapKit)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.alpware.keymapkit) · [GitHub Releases](https://github.com/mahmutaunal/KeymapKit/releases)"
        },
        {
          "name": "ExKeyMo",
          "description": "Open-source generator for custom Android external-keyboard layouts without root. The current static-web version builds a signed layout-provider APK entirely in the browser from a KCM/layout definition.",
          "source": "[GitHub](https://github.com/ris58h/exkeymo) · [Web builder](https://ris58h.github.io/exkeymo/)",
          "install": "Generate the APK in the web builder"
        },
        {
          "name": "External Keyboard Helper Pro (EKH)",
          "description": "Legacy but still useful hardware-keyboard IME for Bluetooth/USB keyboards. Supports custom layouts and in-IME language switching, which can work around apps that consume Android's normal physical-layout shortcut. **Closed-source/old target SDK:** modern Android may block Play installation and require sideloading.",
          "source": "[Official docs](https://www.apedroid.com/android-applications/external-keyboard-helper/documentation)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.apedroid.hwkeyboardhelper)"
        }
      ]
    },
    {
      "name": "Automation",
      "items": [
        {
          "name": "⭐ Recommended — ShiroiKuma Jiyūsagyōban",
          "description": "Open-source Tasker-style Android automation: triggers, tasks, actions, intents, projects, variables and shortcuts. Latest APK is arm64-v8a; uses a separate package ID.",
          "source": "[GitHub](https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban)",
          "install": "[GitHub Releases](https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban/releases/latest)"
        },
        {
          "name": "MacroDroid",
          "description": "No-code/low-code Android automation based on triggers, actions and constraints. Great for device routines, connectivity changes, notifications, scheduled actions and custom automation flows.",
          "source": "[Official site](https://macrodroid.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid)"
        },
        {
          "name": "Automate (LlamaLab)",
          "description": "Powerful visual automation built from flowcharts/blocks. Especially useful for system-state workflows; it exposes blocks such as hardware-keyboard visibility and input-method switching, and can use privileged/ADB-assisted capabilities for deeper Android automation. Free tier supports flows up to its block limit.",
          "source": "[Official site / docs](https://llamalab.com/automate/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.llamalab.automate)"
        },
        {
          "name": "Automation (Jens Schröder)",
          "description": "Long-running open-source rule-based Android automation app with triggers/actions for time, charging, USB, Wi-Fi, Bluetooth, apps, NFC and other device state. Useful lightweight FOSS alternative to commercial automation suites.",
          "source": "[Source / official Gitea](https://git.server47.de/jens/Automation)",
          "install": "[F-Droid](https://f-droid.org/packages/com.jens.automation2/) · [Google Play](https://play.google.com/store/apps/details?id=com.jens.automation2)"
        },
        {
          "name": "Easer",
          "description": "GPLv3 user-defined Android automation based on events, conditions and operations, with plugin-style extensibility. Mature architecture but slower-moving than newer automation projects.",
          "source": "[GitHub](https://github.com/renyuneyun/Easer) · [Project site](https://renyuneyun.github.io/Easer/)",
          "install": "[F-Droid](https://f-droid.org/packages/ryey.easer/)"
        },
        {
          "name": "ShizukuAutoTask",
          "description": "Open-source automation assistant that can execute tasks through either Shizuku/UiAutomation or AccessibilityService. Supports persistent and one-shot tasks, gesture recording and UI-tree inspection.",
          "source": "[GitHub](https://github.com/ITAnt/ShizukuAutoTask)",
          "install": "[Project download link](https://fir.xcxwo.com/tasker)"
        }
      ]
    },
    {
      "name": "Terminals, ADB & SSH",
      "items": [
        {
          "name": "⭐ Recommended — Termux Launcher (PickleHik3)",
          "description": "Independent Termux-based terminal-first Android launcher/fork with native sessions/windows, recursive split and floating panes, layouts, workspace restore, TUI-tuned touch/mouse behavior, scrollback copy mode and keyboard-first shortcuts. Especially interesting for tablets and desktop-like terminal workflows. **Experimental/personal project:** its README says it is vibe-coded and explicitly asks for security review. The `com.termux` edition replaces official Termux; the Nix and VAJ editions can install side-by-side.",
          "source": "[GitHub](https://github.com/PickleHik3/termux-launcher) · [Docs](https://picklehik3.github.io/termux-launcher-site/)",
          "install": "[GitHub Releases](https://github.com/PickleHik3/termux-launcher/releases)"
        },
        {
          "name": "Termius",
          "description": "Polished cross-platform SSH/Mosh/Telnet/SFTP client for remote hosts, with saved hosts/keys, port forwarding, built-in SFTP, multitabs and a mobile keyboard addon. A strong SSH-first option when you want server sessions without maintaining a local Linux environment on Android.",
          "source": "[Official site](https://termius.com/) · [Android feature page](https://www.termius.com/free-ssh-client-for-android)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.server.auditor.ssh.client) · [Android download page](https://termius.com/download/android)"
        },
        {
          "name": "Mobile SSH",
          "description": "Free, closed-source SSH client for Android with up to eight concurrent terminal sessions in a resizable grid, tmux/herdr/Zellij managers, SFTP, saved hosts, SSH jump hosts and port forwarding. Supports Eternal Terminal for persistent remote sessions and alerts when Claude Code or Codex needs attention.",
          "source": "[Official site](https://mobile-ssh.github.io/) · [Docs](https://mobile-ssh.github.io/docs/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.mobile_ssh)"
        },
        {
          "name": "Termux",
          "description": "Full terminal and Linux package environment on Android. Useful for SSH, scripting, Git, Python, local services and command-line tooling without a traditional Linux installation.",
          "source": "[GitHub](https://github.com/termux/termux-app)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux/) · [GitHub Releases](https://github.com/termux/termux-app/releases)"
        },
        {
          "name": "aShell You",
          "description": "On-device ADB shell using supported Shizuku/ADB modes; privileges depend on connection mode.",
          "source": "[GitHub](https://github.com/DP-Hridayan/aShellYou) · [Official source](https://ashellyou.com/)",
          "install": "[GitHub Releases](https://github.com/DP-Hridayan/aShellYou/releases)"
        },
        {
          "name": "LADB",
          "description": "Local ADB shell via Wireless Debugging on Android 11+; OEM compatibility varies.",
          "source": "[GitHub](https://github.com/tytydraco/LADB)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.draco.ladb)"
        },
        {
          "name": "Termux:API",
          "description": "Expose Android features to Termux scripts via companion app and termux-api package; match signing channels.",
          "source": "[GitHub](https://github.com/termux/termux-api)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux.api/)"
        },
        {
          "name": "Termux:Widget",
          "description": "Run Termux scripts via home-screen widgets and shortcuts; match Termux signing channel.",
          "source": "[GitHub](https://github.com/termux/termux-widget)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux.widget/)"
        }
      ]
    },
    {
      "name": "File utilities & editors",
      "items": [
        {
          "name": "ZArchiver",
          "description": "Powerful archive/file utility supporting 7z, ZIP, RAR and many other formats, including creation/extraction and archive browsing.",
          "source": "[Official site](https://zdevs.ru/en/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver)"
        },
        {
          "name": "Leaf (web/PWA)",
          "description": "Offline-capable Markdown and plain-text editor; installable web app on Android, not a native APK.",
          "source": "[Fork](https://github.com/lgg/leaf)",
          "install": "[Web editor](https://lgg.github.io/leaf/editor.html)"
        },
        {
          "name": "SnapCrop",
          "description": "Screenshot editor for Android 10+: detects new screenshots, auto-crops system bars and borders, supports annotations, OCR, sensitive-text redaction and scrolling capture. Core editing works offline; some capture features require Accessibility or media permissions.",
          "source": "[GitHub](https://github.com/SysAdminDoc/SnapCrop)",
          "install": "[GitHub Releases](https://github.com/SysAdminDoc/SnapCrop/releases/latest)"
        }
      ]
    },
    {
      "name": "Network, VPN, proxy & censorship tools",
      "items": [
        {
          "name": "⭐ Recommended — v2RayTun",
          "description": "Cross-platform Xray-based proxy client for importing your own configs/subscriptions. Supports modern V2Ray/Xray-style protocols; it does **not** sell/provide VPN servers itself.",
          "source": "[Official GitHub (roadmap/releases)](https://github.com/LXST-CODE/v2RayTun) · [Developer site](https://databridges.tech/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2raytun.android) · [GitHub Releases](https://github.com/LXST-CODE/v2RayTun/releases)"
        },
        {
          "name": "⭐ Recommended — Happ — Proxy Utility",
          "description": "Xray-core proxy client with routing and VLESS Reality, VMess, Trojan, Shadowsocks, SOCKS and Hysteria2. The project explicitly does not provide servers; bring your own config/subscription.",
          "source": "[GitHub](https://github.com/Happ-proxy/happ-android) · [Official site](https://happ.su/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.happproxy) · [GitHub APK](https://github.com/Happ-proxy/happ-android/releases/latest)"
        },
        {
          "name": "⭐ Recommended — OneXray",
          "description": "Open-source Xray-core proxy client with subscriptions, routing and custom JSON configs; bring your own server/config.",
          "source": "[GitHub](https://github.com/YuanDevTeam/OneXray)",
          "install": "[GitHub Releases](https://github.com/YuanDevTeam/OneXray/releases)"
        },
        {
          "name": "⭐ Recommended — ByeByeDPI / ByeDPI for Android",
          "description": "Runs ByeDPI locally and routes traffic through it to work around some DPI-based filtering. It uses Android's VPN interface for local traffic redirection but is **not a remote VPN service**: it does not encrypt traffic by itself or hide your public IP. Works without root and supports split tunneling.",
          "source": "[Current project](https://github.com/romanvht/ByeByeDPI) · [original implementation](https://github.com/dovecoteescapee/ByeDPIAndroid) · [Official site](https://byebyedpi.xyz/)",
          "install": "[GitHub Releases](https://github.com/romanvht/ByeByeDPI/releases/latest)"
        },
        {
          "name": "sing-box (SFA)",
          "description": "Official Android client for the universal sing-box proxy platform. Handles local/remote profiles and TUN transparent proxying through Android `VpnService`; excellent when you want a flexible low-level multi-protocol client.",
          "source": "[Android source](https://github.com/SagerNet/sing-box-for-android) · [core](https://github.com/SagerNet/sing-box) · [Docs](https://sing-box.sagernet.org/clients/android/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.nekohasekai.sfa) · [F-Droid](https://f-droid.org/packages/io.nekohasekai.sfa/) · [GitHub Releases](https://github.com/SagerNet/sing-box/releases)"
        },
        {
          "name": "V2rayGG",
          "description": "Privacy-focused V2RayNG-style client with VLESS, VMess, Shadowsocks and advanced routing/profile support. The Play listing describes it as open source, but its advertised source URL is currently unavailable (audited 2026-10-01), so no unofficial replacement repo is linked here.",
          "source": "Source advertised by the Play listing is currently unavailable",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.github.v2raygg)"
        },
        {
          "name": "Shadowrocket for Android (Cross Ltd.)",
          "description": "Android proxy/VPN client with built-in nodes plus VMess, VLESS, Trojan, Shadowsocks, Hysteria2, WireGuard, SOCKS/HTTP and subscription import. **Do not confuse it with the unrelated original iOS Shadowrocket app.**",
          "source": "Closed source; no verified public source repository found",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2cross.proxy)"
        },
        {
          "name": "Tailscale",
          "description": "Open-source Android client for a WireGuard-based identity-aware mesh/overlay network. Best for securely reaching your own devices, homelab and private networks rather than as a generic V2Ray-style subscription client.",
          "source": "[GitHub](https://github.com/tailscale/tailscale-android) · [Official site](https://tailscale.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.tailscale.ipn) · [Official APK packages](https://pkgs.tailscale.com/stable/#android)"
        },
        {
          "name": "V2BOX",
          "description": "Multi-protocol proxy client supporting VLESS/VMess, Shadowsocks, Trojan, SSH, Hysteria/Hysteria2, Reality and subscription imports. Closed-source client distributed by HexaSoftware.",
          "source": "[Developer site](https://hexasoftware.dev/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box)"
        },
        {
          "name": "V2Ray Client+ (V2ray VPN Client: Xray Vless)",
          "description": "Lightweight V2Ray/Xray client focused on VLESS Reality / XTLS RPRX Vision with `vless://` and QR import. Useful when you want a simple VLESS-focused client rather than a huge configuration UI.",
          "source": "Closed source; no verified public source repository found",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2ray.client)"
        },
        {
          "name": "Hiddify",
          "description": "Open-source multi-platform client based on sing-box, with TUN mode, automatic node selection, remote profiles and broad support for VLESS/VMess/Reality/Hysteria2/TUIC/SSH/WireGuard and common subscription formats.",
          "source": "[GitHub](https://github.com/hiddify/hiddify-app) · [Official site](https://hiddify.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=app.hiddify.com) · [GitHub Releases](https://github.com/hiddify/hiddify-app/releases/latest)"
        },
        {
          "name": "Outline Client",
          "description": "Open-source client designed for Outline Server and also **fully compatible with standard Shadowsocks servers**. Good when you want a straightforward Shadowsocks-oriented client/server workflow.",
          "source": "[GitHub](https://github.com/OutlineFoundation/outline-apps) · [Official site](https://getoutline.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.outline.android.client) · [official direct APK](https://developer.getoutline.org/download-links/)"
        },
        {
          "name": "WG Tunnel",
          "description": "WireGuard/AmneziaWG client with per-app routing and automatic tunnel controls; occupies VPN slot.",
          "source": "[GitHub](https://github.com/wgtunnel/android) · [Official source](https://wgtunnel.com/)",
          "install": "[GitHub Releases](https://github.com/wgtunnel/android/releases)"
        },
        {
          "name": "WireGuard (official)",
          "description": "Reference WireGuard client; bring your own tunnel configuration.",
          "source": "[GitHub](https://github.com/WireGuard/wireguard-android) · [Official source](https://git.zx2c4.com/wireguard-android/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wireguard.android)"
        },
        {
          "name": "Orbot",
          "description": "Tor routing for selected apps or device traffic; local VPN mode can conflict with other VPNs.",
          "source": "[GitHub](https://github.com/guardianproject/orbot-android) · [Official source](https://orbot.app/)",
          "install": "[GitHub Releases](https://github.com/guardianproject/orbot-android/releases)"
        },
        {
          "name": "WINGS V",
          "description": "Open-source Xray/VLESS, WireGuard, AmneziaWG and VK TURN client with per-app routing, profiles, Quick Settings tiles and VPN tethering. Review telemetry and remote-control capabilities when using Guardian.",
          "source": "[GitHub](https://github.com/WINGS-N/WINGSV)",
          "install": "[GitHub Releases](https://github.com/WINGS-N/WINGSV/releases)"
        },
        {
          "name": "RKNHardering",
          "description": "Audits an Android device for VPN/proxy detection signals: interfaces, routes, DNS, public-IP mismatches, local proxies, installed VPN apps and other indicators. Useful for understanding what another app may be able to infer about your VPN/proxy setup.",
          "source": "[GitHub](https://github.com/xtclovver/RKNHardering)",
          "install": "[GitHub Releases](https://github.com/xtclovver/RKNHardering/releases/latest) · [F-Droid](https://f-droid.org/packages/com.notcvnt.rknhardering/)"
        },
        {
          "name": "Rethink DNS + Firewall + VPN",
          "description": "DNS, firewall, connection monitor and WireGuard proxy routing; uses Android VPN slot.",
          "source": "[GitHub](https://github.com/celzero/rethink-app) · [Official source](https://rethinkfirewall.com/)",
          "install": "[GitHub Releases](https://github.com/celzero/rethink-app/releases)"
        },
        {
          "name": "PCAPdroid",
          "description": "No-root connection monitoring and PCAP export with app attribution; local VPN conflicts with other VPNs.",
          "source": "[GitHub](https://github.com/emanuele-f/PCAPdroid) · [Official source](https://emanuele-f.github.io/PCAPdroid/)",
          "install": "[GitHub Releases](https://github.com/emanuele-f/PCAPdroid/releases)"
        },
        {
          "name": "TrackerControl",
          "description": "Inspect and block trackers using local VPN; does not replace a remote VPN.",
          "source": "[GitHub](https://github.com/TrackerControl/tracker-control-android) · [Official source](https://trackercontrol.org/)",
          "install": "[GitHub Releases](https://github.com/TrackerControl/tracker-control-android/releases)"
        },
        {
          "name": "AdAway",
          "description": "Block ads with root-based hosts or local VPN; latter occupies VPN slot.",
          "source": "[GitHub](https://github.com/AdAway/AdAway) · [Official source](https://adaway.org/)",
          "install": "[GitHub Releases](https://github.com/AdAway/AdAway/releases)"
        }
      ]
    },
    {
      "name": "Android Auto & car head units",
      "items": [
        {
          "name": "Fermata Auto / Fermata Media Player",
          "description": "Open-source media player with audio, video, IPTV, playlists and Android Auto support. Useful when you need a much more capable media experience than the stock Android Auto media apps provide.",
          "source": "[GitHub](https://github.com/AndreyPavlenko/Fermata)",
          "install": "[GitHub Releases](https://github.com/AndreyPavlenko/Fermata/releases/latest)"
        },
        {
          "name": "Headunit Reloaded (HUR)",
          "description": "Turns an Android tablet/head unit into an **Android Auto receiver/emulator**. Useful for DIY head units and tablets mounted in a car. Current connection behavior depends on the Android Auto version and device; check the Play listing/release notes for current USB/wireless limitations.",
          "source": "[Historical GPL source](https://github.com/borconi/headunit) *(legacy code; do not assume it matches the current Play build)* · [official support thread](https://forum.xda-developers.com/t/android-4-1-headunit-reloaded-for-android-auto-with-wifi.3432348/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=gb.xxy.hr)"
        },
        {
          "name": "KingInstaller",
          "description": "Installs APKs while setting installer metadata so Android/Android Auto may treat them as Play-installed. Current versions offer classic, Shizuku and root-assisted methods. Compatibility is ROM/Android-Auto dependent.",
          "source": "[GitHub](https://github.com/fcaronte/KingInstaller)",
          "install": "[GitHub Releases](https://github.com/fcaronte/KingInstaller/releases)"
        },
        {
          "name": "AAStore (Android Auto Store)",
          "description": "**Deprecated.** Legacy installer for third-party Android Auto apps. Use AAAD instead; compatibility varies by Android Auto version.",
          "source": "[Legacy GitHub](https://github.com/croccio/Android-Auto-Store)",
          "install": "Not recommended; see AAAD"
        },
        {
          "name": "AAAD (Android Auto Apps Downloader)",
          "description": "Installer for third-party Android Auto apps outside Google Play. Free-tier limits apply; compatibility varies by Android Auto version.",
          "source": "[GitHub](https://github.com/shmykelsa/AAAD)",
          "install": "[GitHub Releases](https://github.com/shmykelsa/AAAD/releases/latest)"
        },
        {
          "name": "YT Auto",
          "description": "Open-source YouTube client for Android Auto with phone remote, history, subscriptions and playback settings. Android 10+. Compatibility depends on Android Auto version. Watch video only while safely parked.",
          "source": "[GitHub](https://github.com/begati/yt-auto)",
          "install": "[GitHub Releases](https://github.com/begati/yt-auto/releases/latest)"
        }
      ]
    },
    {
      "name": "Media, audio & streaming",
      "items": [
        {
          "name": "⭐ Recommended — CenturyPlay",
          "description": "Stream Android system audio to AirPlay speakers; capture and receiver compatibility depend on device and Android version.",
          "source": "[Original](https://github.com/g8row/centuryplay) · [Fork](https://github.com/lgg/centuryplay)",
          "install": "[Project / releases](https://github.com/g8row/centuryplay/releases)"
        },
        {
          "name": "YouTube ReVanced / ReVanced Manager",
          "description": "Open-source patching platform for Android apps. Commonly used to build a customized YouTube client with selected patches. Use the official Manager and patch your own supported APK rather than downloading random pre-patched APKs.",
          "source": "[GitHub](https://github.com/ReVanced/revanced-manager) · [Official site](https://revanced.app/)",
          "install": "[Official download](https://revanced.app/download) · [GitHub Releases](https://github.com/ReVanced/revanced-manager/releases/latest) · [Vanced.to APK (third-party)](https://vanced.to/revanced-manager#download-apk)"
        },
        {
          "name": "Universal Patch Manager",
          "description": "Open-source alternative to ReVanced Manager for on-device patching with ReVanced, Morphe and Reseam. Saves patch profiles, supports APK downloader plugins, batch patching and automatic repatching of opted-in apps when patch bundles change, with optional Shizuku installation. Initial configuration is required; use trusted APK and patch sources.",
          "source": "[GitHub](https://github.com/Jman-Github/Universal-Patch-Manager)",
          "install": "[GitHub Releases](https://github.com/Jman-Github/Universal-Patch-Manager/releases/latest)"
        },
        {
          "name": "ReVanced GmsCore",
          "description": "ReVanced's microG fork for **non-root patched Google apps**. It is designed to coexist with normal Google Play Services and is the relevant GmsCore package when a ReVanced patch explicitly requires “GmsCore support”.",
          "source": "[GitHub](https://github.com/ReVanced/GmsCore)",
          "install": "[GitHub Releases](https://github.com/ReVanced/GmsCore/releases/latest)"
        },
        {
          "name": "microG Services (upstream)",
          "description": "Free/open-source replacement implementation of Google Play Services APIs, mainly for ROMs/devices where regular Google Play Services are unavailable or intentionally not used. **Different purpose from ReVanced GmsCore.**",
          "source": "[GitHub](https://github.com/microg/GmsCore) · [Official site](https://microg.org/)",
          "install": "[Official download docs](https://github.com/microg/GmsCore/wiki/Downloads) · [GitHub Releases](https://github.com/microg/GmsCore/releases/latest)"
        },
        {
          "name": "AirMusic Pro",
          "description": "Full paid version of AirMusic. Streams audio from almost any Android app to AirPlay/AirPlay 2, Sonos, Chromecast, DLNA, HEOS, Roku, Fire TV and other receivers over the local network. It is a **one-time purchase**, with no AirMusic account or subscription required. The Android app itself is not published as open source; an official Magisk module exists for optional root-based audio capture.",
          "source": "[Official site](https://www.airmusic.app/) · [official Magisk module](https://github.com/Magisk-Modules-Repo/airmusic)",
          "install": "[Google Play — Pro](https://play.google.com/store/apps/details?id=app.airmusic.pro)"
        },
        {
          "name": "AirMusic Trial",
          "description": "Free trial for checking whether AirMusic works with your exact Android apps, phone and receivers **before buying Pro**. It has the same basic streaming purpose, but after 10 minutes of playback it adds test signals; restarting AirMusic starts another 10-minute test period.",
          "source": "[Official site](https://www.airmusic.app/)",
          "install": "[Google Play — Trial](https://play.google.com/store/apps/details?id=app.airmusic.trial)"
        },
        {
          "name": "AudioRelay",
          "description": "Streams PC audio to Android, uses an Android phone as a PC microphone, or sends Android audio to another device. Supports Wi-Fi and USB and is useful for low-latency improvised audio routing.",
          "source": "[Official site](https://audiorelay.net/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.azefsw.audioconnect) · [Desktop downloads](https://audiorelay.net/downloads)"
        },
        {
          "name": "Cider",
          "description": "Commercial alternative Apple Music client; Android beta access may require a purchase/account. Legacy v1 source is not current Android code.",
          "source": "[Official site](https://cider.sh/)",
          "install": "[Android download](https://cider.sh/downloads/android)"
        },
        {
          "name": "VLC",
          "description": "Open-source media player for local media and network streams, including unusual formats; Android and Android TV.",
          "source": "[Official site](https://www.videolan.org/vlc/download-android.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.videolan.vlc) · [Official APK](https://download.videolan.org/pub/videolan/vlc-android/last/)"
        }
      ]
    },
    {
      "name": "NFC & RFID",
      "items": [
        {
          "name": "MIFARE Classic Tool (MCT)",
          "description": "Low-level Android NFC utility for reading, writing, analyzing and managing keys/dumps for **MIFARE Classic** tags. Very useful for inspecting compatible cards and tags.",
          "source": "[GitHub](https://github.com/ikarus23/MifareClassicTool)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=de.syss.MifareClassicTool) · [F-Droid](https://f-droid.org/packages/de.syss.MifareClassicTool/) · [official APK](https://www.icaria.de/mct/releases/)"
        },
        {
          "name": "RFID Tools (RRG)",
          "description": "Android frontend/toolkit for external RFID/NFC hardware including Proxmark3 RDV4, ACR122U, Chameleon Mini and PN532-class devices.",
          "source": "[GitHub](https://github.com/RfidResearchGroup/RFIDtools)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.rfidresearchgroup.rfidtools) · [GitHub Releases](https://github.com/RfidResearchGroup/RFIDtools/releases)"
        },
        {
          "name": "NFC Tools",
          "description": "Friendly general-purpose NFC reader/writer for NDEF tags and common tag workflows. Better suited to everyday NFC tags than low-level MIFARE research.",
          "source": "[Official site](https://www.wakdev.com/en/apps.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wakdev.wdnfc)"
        },
        {
          "name": "NFC Tools Pro",
          "description": "Paid edition of NFC Tools with the same easy read/write workflow plus the Pro feature set from Wakdev. Useful if the free version already fits your workflow and you want the expanded edition.",
          "source": "[Official site](https://www.wakdev.com/en/apps.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wakdev.nfctools.pro)"
        },
        {
          "name": "NFC TagWriter by NXP",
          "description": "NXP's official app for writing NDEF content such as contacts, URLs/bookmarks, text, Wi-Fi/Bluetooth handover and other records to NFC tags.",
          "source": "[Official NXP page](https://www.nxp.com/design/design-center/software/rfid-developer-resources/nfc-tagwriter-app-by-nxp%3ANFC-TAGWRITER)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.nxp.nfc.tagwriter)"
        },
        {
          "name": "NFC TagInfo by NXP",
          "description": "Diagnostic tool from NXP for identifying NFC/RFID tag technology and inspecting supported card/tag information. Excellent first step when you do not yet know what type of tag you are dealing with.",
          "source": "[NXP apps](https://www.nxp.com/pages/nxp-applications%3ANXP-APPS)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.nxp.taginfolite)"
        },
        {
          "name": "MIFARE Ultralight Tool",
          "description": "Focused reader/writer/scanner for MIFARE Ultralight-family tags (including common NTAG variants).",
          "source": "[MTools Tec](https://shop.mtoolstec.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.mtoolstec.mifareultralighttool)"
        },
        {
          "name": "Chameleon Ultra GUI (CU GUI)",
          "description": "Cross-platform open-source controller for Chameleon Ultra/Lite via USB-OTG or BLE: firmware updates, card read/write, saved-card/dictionary management and key recovery.",
          "source": "[GitHub](https://github.com/GameTec-live/ChameleonUltraGUI) · [Docs](https://gametec-live.com/ChameleonUltraGUI/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.chameleon.ultra) · [GitHub Releases](https://github.com/GameTec-live/ChameleonUltraGUI/releases)"
        },
        {
          "name": "PCR532",
          "description": "Companion tooling around PCR532/PN532 RFID hardware. MTools Tec's current PCR532 hardware page recommends MTools, MTools BLE and RFID Tools; there is also a newer independent open-source Android client/rewrite for PCR532 Pro/compatible PN532 devices.",
          "source": "[PCR532 hardware/software page](https://shop.mtoolstec.com/product/pcr532) · [community Android client](https://github.com/touzi/PCR532)",
          "install": "[Community project](https://github.com/touzi/PCR532)"
        },
        {
          "name": "MTools",
          "description": "NFC/RFID utility for reading, writing and analyzing MIFARE Classic/Ultralight data using the phone's NFC or external ACR122U/PN532-class readers.",
          "source": "[MTools Tec](https://shop.mtoolstec.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=tk.toolkeys.mtools)"
        },
        {
          "name": "MTools BLE",
          "description": "All-in-one BLE/external-reader companion for PN532 BLE, PCR532, Chameleon Ultra/Lite and related hardware, with MIFARE/DESFire/APDU tools, dump/key management and firmware utilities.",
          "source": "[MTools docs](https://docs.mtoolstec.com/help-and-info-mtools-lite)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.mtoolstec.mtoolsLite)"
        }
      ]
    },
    {
      "name": "Games & free alternatives",
      "items": [
        {
          "name": "Lichess",
          "description": "Fully free/libre open-source chess platform with online play, puzzles, analysis, studies, tournaments and Stockfish. A strong no-subscription alternative for people who do not need Chess.com's paid ecosystem.",
          "source": "[GitHub](https://github.com/lichess-org/mobile) · [Official site](https://lichess.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.lichess.mobileV2)"
        }
      ]
    },
    {
      "name": "Browsers",
      "items": [
        {
          "name": "Google Chrome",
          "description": "Chromium browser with cross-device sync; desktop extensions are not available in standard Chrome for Android.",
          "source": "[Official site](https://www.google.com/chrome/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.android.chrome)"
        },
        {
          "name": "Firefox",
          "description": "Open-source browser with Android-compatible extensions, privacy controls and sync.",
          "source": "[Official site](https://www.mozilla.org/firefox/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.mozilla.firefox)"
        },
        {
          "name": "Comet",
          "description": "AI-assisted browser with built-in ad blocking; cloud assistant features may process browsing data. Review permissions.",
          "source": "[Official site](https://www.perplexity.ai/comet)",
          "install": "[Android download](https://www.perplexity.ai/comet)"
        }
      ]
    }
  ],
  "ru": [
    {
      "name": "Дисплеи, remote desktop и multi-screen",
      "items": [
        {
          "name": "⭐ Рекомендуем — spacedesk",
          "description": "Превращает Android-телефон или планшет в дополнительный монитор для Windows по Wi-Fi, LAN или USB, с поддержкой touch/input. Отличный вариант, когда **хост — Windows**.",
          "source": "[Официальный сайт](https://www.spacedesk.net/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=ph.spacedesk.beta)"
        },
        {
          "name": "⭐ Рекомендуем — MagicDesk",
          "description": "Android workstation и multi-display manager. Ключевая возможность — **перенос уже запущенных Android tasks между дисплеями**, что позволяет обходить ограничения фирменных desktop mode, перехватывающих обычный запуск приложений.",
          "source": "[GitHub](https://github.com/mekhontsev/magicdesk)",
          "install": "[GitHub Releases](https://github.com/mekhontsev/magicdesk/releases/latest)"
        },
        {
          "name": "⭐ Рекомендуем — Shizuku",
          "description": "Даёт совместимым приложениям доступ к привилегированным Android API через ADB/root без необходимости давать каждому приложению полноценный root. Нужен для полного функционала нескольких инструментов из этой подборки.",
          "source": "[GitHub](https://github.com/RikkaApps/Shizuku) · [Официальная документация](https://shizuku.rikka.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api) · [GitHub Releases](https://github.com/RikkaApps/Shizuku/releases)"
        },
        {
          "name": "SuperDisplay",
          "description": "Превращает Android-планшет/телефон в производительный второй экран или графический планшет для Windows по USB/Wi-Fi, с поддержкой стилуса и давления на совместимом железе.",
          "source": "[Официальный сайт](https://superdisplay.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.kelocube.mirrorclient)"
        },
        {
          "name": "Mirror — Screen Mirroring Manager",
          "description": "Создаёт Android virtual displays и умеет стримить их через встроенный Sunshine-сервер в Moonlight. Это основа нашей Android-to-Android multi-display схемы.",
          "source": "[GitHub](https://github.com/jqssun/android-display-mirror)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.displaymirror) · [GitHub Releases](https://github.com/jqssun/android-display-mirror/releases/latest)"
        },
        {
          "name": "Extend — Display Manager for Android",
          "description": "Управляет физическими и виртуальными Android-дисплеями, запускает приложения на выбранном экране, помогает с display behavior и input. Полезный компаньон к Mirror.",
          "source": "[GitHub](https://github.com/jqssun/android-display-extend)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.displayextend) · [GitHub Releases](https://github.com/jqssun/android-display-extend/releases/latest)"
        },
        {
          "name": "Moonlight",
          "description": "Open-source клиент Sunshine/GameStream. В этой подборке используется на **принимающем Android-устройстве**, чтобы видеть и управлять виртуальным дисплеем основного Android-девайса.",
          "source": "[GitHub](https://github.com/moonlight-stream/moonlight-android)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.limelight) · [GitHub Releases](https://github.com/moonlight-stream/moonlight-android/releases)"
        },
        {
          "name": "scrcpy",
          "description": "Управление Android с ПК через USB/Wi-Fi; требуется ADB, без root.",
          "source": "[GitHub](https://github.com/Genymobile/scrcpy)",
          "install": "[GitHub Releases](https://github.com/Genymobile/scrcpy/releases)"
        },
        {
          "name": "Chrome Remote Desktop",
          "description": "Удалённый доступ к компьютеру с Android; нужны настройка хоста и аккаунт Google.",
          "source": "[Официальный сайт](https://remotedesktop.google.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.google.chromeremotedesktop)"
        }
      ]
    },
    {
      "name": "Передача файлов и связь между устройствами",
      "items": [
        {
          "name": "LocalSend",
          "description": "Быстрая зашифрованная локальная передача файлов и текста между Android, iOS, Windows, macOS и Linux. Облако и интернет не нужны, если устройства находятся в одной LAN. Отличная AirDrop-подобная утилита для смешанного парка устройств.",
          "source": "[GitHub](https://github.com/localsend/localsend) · [Официальный сайт](https://localsend.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.localsend.localsend_app)"
        },
        {
          "name": "KDE Connect",
          "description": "Передача файлов, уведомлений, управление медиа и вводом; буфер зависит от версии Android.",
          "source": "[GitHub](https://github.com/KDE/kdeconnect-android) · [Официальный источник](https://invent.kde.org/network/kdeconnect-android)",
          "install": "[F-Droid](https://f-droid.org/packages/org.kde.kdeconnect_tp/)"
        },
        {
          "name": "Syncthing-Fork",
          "description": "Постоянная P2P-синхронизация папок. Поддерживаемый форк researchxxl вместо архивного nel0x; проверьте настройки батареи.",
          "source": "[GitHub](https://github.com/researchxxl/syncthing-android)",
          "install": "[F-Droid](https://f-droid.org/packages/com.github.catfriend1.syncthingfork/)"
        },
        {
          "name": "Round Sync",
          "description": "Синхронизация папок через rclone. Учитывайте учётные данные и фоновые ограничения; обновления редкие.",
          "source": "[GitHub](https://github.com/newhinton/Round-Sync) · [Официальный источник](https://roundsync.com/)",
          "install": "[GitHub Releases](https://github.com/newhinton/Round-Sync/releases)"
        }
      ]
    },
    {
      "name": "Магазины приложений и управление пакетами",
      "items": [
        {
          "name": "⭐ Рекомендуем — Obtainium",
          "description": "Установка и обновление APK из релизов разработчиков; опционально Shizuku. Проверяйте источник и подпись.",
          "source": "[GitHub](https://github.com/ImranR98/Obtainium) · [Официальный источник](https://obtainium.imranr.dev/)",
          "install": "[GitHub Releases](https://github.com/ImranR98/Obtainium/releases)"
        },
        {
          "name": "F-Droid",
          "description": "Репозиторий и клиент для свободных/open-source Android-приложений. Полезен для FOSS-софта, которого нет в Google Play, и для community/reproducible builds.",
          "source": "[Официальный сайт](https://f-droid.org/) · [исходники клиента](https://gitlab.com/fdroid/fdroidclient)",
          "install": "[Официальная загрузка](https://f-droid.org/)"
        },
        {
          "name": "SAI (Split APKs Installer)",
          "description": "Устанавливает и экспортирует split APK bundles (`.apks`) из Android App Bundle, есть root и rootless способы установки. Upstream сейчас скорее maintenance-only, поэтому это полезный специализированный/legacy инструмент, а не активно развивающийся проект.",
          "source": "[GitHub](https://github.com/Aefyr/SAI)",
          "install": "[F-Droid](https://f-droid.org/packages/com.aefyr.sai.fdroid/) · [Google Play](https://play.google.com/store/apps/details?id=com.aefyr.sai)"
        },
        {
          "name": "App Manager",
          "description": "Очень мощный менеджер приложений: components, permissions, trackers, manifest, установка APK/APKS/APKM/XAPK, backup, debloat, logcat и множество ADB/root-assisted операций.",
          "source": "[GitHub](https://github.com/MuntashirAkon/AppManager) · [Документация](https://muntashirakon.github.io/AppManager/)",
          "install": "[F-Droid](https://f-droid.org/packages/io.github.muntashirakon.AppManager/) · [GitHub Releases](https://github.com/MuntashirAkon/AppManager/releases)"
        },
        {
          "name": "AppManagerNG",
          "description": "Open-source менеджер пакетов для Android 5+: анализ разрешений, подписей и компонентов, установка split APK, debloat, заморозка и резервное копирование приложений. Поддерживает режимы без root, Shizuku, ADB и root; расширенные операции зависят от привилегий. Есть версии Full и FLOSS.",
          "source": "[GitHub](https://github.com/SysAdminDoc/AppManagerNG)",
          "install": "[Full APK](https://github.com/SysAdminDoc/AppManagerNG/releases/latest/download/AppManagerNG-reproducible-full-release.apk) · [FLOSS APK](https://github.com/SysAdminDoc/AppManagerNG/releases/latest/download/AppManagerNG-reproducible-floss-release.apk)"
        },
        {
          "name": "Aurora Store",
          "description": "Независимый открытый клиент Google Play; не связан с Google. Изменения API могут нарушать загрузки.",
          "source": "[Официальный источник](https://gitlab.com/AuroraOSS/AuroraStore)",
          "install": "[F-Droid](https://f-droid.org/packages/com.aurora.store/)"
        },
        {
          "name": "Install with Options",
          "description": "Расширенная установка APK через Shizuku, включая поддерживаемые test-only и старые target SDK; проверяйте источник APK.",
          "source": "[GitHub](https://github.com/zacharee/InstallWithOptions)",
          "install": "[GitHub Releases](https://github.com/zacharee/InstallWithOptions/releases)"
        }
      ]
    },
    {
      "name": "Системные настройки и power-user доступ",
      "items": [
        {
          "name": "⭐ Рекомендуем — Hidden Settings",
          "description": "Открывает экраны Android-настроек, activities, диагностику и страницы производителя, до которых трудно или невозможно добраться через обычное меню Settings. Есть создание ярлыков и часть действий через Shizuku/root.",
          "source": "[Официальный сайт](https://www.ceyhanapps.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.ceyhan.sets)"
        },
        {
          "name": "⭐ Рекомендуем — Shizuku",
          "description": "Мост к привилегированным API, который используют многие продвинутые Android-утилиты без полноценного root.",
          "source": "[GitHub](https://github.com/RikkaApps/Shizuku) · [Официальная документация](https://shizuku.rikka.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api) · [GitHub Releases](https://github.com/RikkaApps/Shizuku/releases)"
        },
        {
          "name": "⭐ Рекомендуем — Chronotif",
          "description": "Privacy-first форк lgg проекта nagarete/chronotif: панель уведомлений и опциональный экран блокировки Android 11+. Сбор анонимной статистики и автоматическая установка обновлений по умолчанию выключены (opt-in). Форк может отставать от оригинала.",
          "source": "[Privacy-first форк](https://github.com/lgg/chronotif)",
          "install": "[Релизы форка](https://github.com/lgg/chronotif/releases)"
        },
        {
          "name": "CPU X",
          "description": "Подробная информация и диагностика устройства: SoC/CPU, RAM, камеры, сенсоры, батарея/ток/температура, мониторинг скорости сети и базовые аппаратные тесты.",
          "source": "[Сайт разработчика](https://adalve.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.abs.cpu_z_advance)"
        },
        {
          "name": "SetEdit (Settings Database Editor)",
          "description": "Прямой редактор таблиц Android Settings database. Полезен для параметров, которые OEM не показывает в обычном UI. **Используйте осторожно:** неправильные значения могут сломать поведение системы; запись в SECURE/GLOBAL на некоторых Android/ROM требует ADB-разрешения или root.",
          "source": "Закрытые исходники / официальная дистрибуция через Google Play",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=by4a.setedit22)"
        },
        {
          "name": "Canta",
          "description": "Удаление лишних пакетов без полного root через Shizuku. Сначала проверьте риски и восстановление.",
          "source": "[GitHub](https://github.com/samolego/Canta)",
          "install": "[GitHub Releases](https://github.com/samolego/Canta/releases)"
        },
        {
          "name": "Activity Launcher",
          "description": "Поиск доступных Android Activity и создание ярлыков; не все Activity доступны для внешнего запуска.",
          "source": "[GitHub](https://github.com/ActivityLauncher/ActivityLauncher)",
          "install": "[GitHub Releases](https://github.com/ActivityLauncher/ActivityLauncher/releases)"
        },
        {
          "name": "Shelter",
          "description": "Изоляция, второй экземпляр и заморозка приложений через рабочий профиль Android.",
          "source": "[GitHub](https://github.com/PeterCxy/Shelter) · [Официальный источник](https://gitea.angry.im/PeterCxy/Shelter)",
          "install": "[F-Droid](https://f-droid.org/packages/net.typeblog.shelter/)"
        },
        {
          "name": "SD Maid 2/SE",
          "description": "Анализ памяти, очистка остатков и дублей; опционально Shizuku/root, часть функций платная.",
          "source": "[GitHub](https://github.com/d4rken-org/sdmaid-se)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=eu.darken.sdmse)"
        },
        {
          "name": "Hail",
          "description": "Заморозка приложений через Shizuku/root/device-owner. Может отключать уведомления.",
          "source": "[GitHub](https://github.com/aistra0528/Hail)",
          "install": "[GitHub Releases](https://github.com/aistra0528/Hail/releases)"
        },
        {
          "name": "Neo Backup",
          "description": "Резервное копирование приложений и данных с root. Проверяйте копии и совместимость перед восстановлением.",
          "source": "[GitHub](https://github.com/NeoApplications/Neo-Backup)",
          "install": "[GitHub Releases](https://github.com/NeoApplications/Neo-Backup/releases)"
        },
        {
          "name": "LibChecker",
          "description": "Просмотр компонентов, нативных библиотек и SDK приложений; дополнение к App Manager.",
          "source": "[GitHub](https://github.com/LibChecker/LibChecker)",
          "install": "[GitHub Releases](https://github.com/LibChecker/LibChecker/releases)"
        }
      ]
    },
    {
      "name": "Клавиатуры, ввод и remapping",
      "items": [
        {
          "name": "⭐ Рекомендуем — Key Mapper",
          "description": "Open-source инструмент для переназначения аппаратных клавиш/кнопок и автоматизации: физические клавиатуры, мышь, геймпады, volume/side buttons, гарнитуры и экранные кнопки. Есть гибкие triggers/actions/macros, constraints, app-specific mappings и Expert Mode для более глубокого системного перехвата ввода.",
          "source": "[GitHub](https://github.com/keymapperorg/KeyMapper) · [Официальный сайт / документация](https://keymapper.app/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.sds100.keymapper) · [F-Droid](https://f-droid.org/packages/io.github.sds100.keymapper/) · [GitHub Releases](https://github.com/keymapperorg/KeyMapper/releases)"
        },
        {
          "name": "Pastiera",
          "description": "Современный GPLv3 Android IME с упором на физические клавиатуры. Есть настраиваемые layouts, Cyrillic/translit, JSON import/export, hardware-key shortcuts, переключение раскладок и полноценная экранная клавиатура. Подходит, если хочется одним IME закрыть и physical, и soft keyboard. Pastiera 0.86 — последняя feature-версия; активная разработка переезжает в Plektra.",
          "source": "[GitHub](https://github.com/palsoftware/pastiera) · [Официальный сайт](https://pastiera.eu/)",
          "install": "[GitHub Releases](https://github.com/palsoftware/pastiera/releases)"
        },
        {
          "name": "Plektra",
          "description": "GPLv3-преемник Pastiera, куда переносится активная разработка. Стоит отслеживать как современный physical-keyboard IME, но пока проект заметно более ранний, чем Pastiera.",
          "source": "[GitHub](https://github.com/pkb-rocks/plektra)",
          "install": "Исходники / releases по мере появления"
        },
        {
          "name": "TypeQ25",
          "description": "GPLv3 IME для Android-устройств с физической QWERTY-клавиатурой, в первую очередь Unihertz/Zinwa. Поддерживает modifier/navigation modes, shortcuts, редактирование layouts и multi-language input.",
          "source": "[GitHub](https://github.com/sriharshaKanukuntla/TypeQ25)",
          "install": "[GitHub Releases](https://github.com/sriharshaKanukuntla/TypeQ25/releases)"
        },
        {
          "name": "KeymapKit",
          "description": "Провайдер системных раскладок физической клавиатуры: добавляет Android hardware-keyboard layouts через KCM, не становясь IME и не требуя root, Accessibility или фонового сервиса. Полезен, когда в Android просто нет нужной раскладки.",
          "source": "[GitHub](https://github.com/mahmutaunal/KeymapKit)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.alpware.keymapkit) · [GitHub Releases](https://github.com/mahmutaunal/KeymapKit/releases)"
        },
        {
          "name": "ExKeyMo",
          "description": "Open-source генератор кастомных раскладок внешней клавиатуры без root. Текущая static-web версия прямо в браузере собирает подписанный layout-provider APK из KCM/настроенной раскладки.",
          "source": "[GitHub](https://github.com/ris58h/exkeymo) · [Web builder](https://ris58h.github.io/exkeymo/)",
          "install": "Сгенерировать APK через web builder"
        },
        {
          "name": "External Keyboard Helper Pro (EKH)",
          "description": "Старый, но всё ещё полезный hardware-keyboard IME для Bluetooth/USB-клавиатур. Поддерживает кастомные layouts и собственное переключение языка внутри IME, что помогает обходить приложения, которые перехватывают стандартный Android shortcut смены physical layout. **Closed-source/старый target SDK:** на новых Android Play может блокировать установку, тогда нужен sideload.",
          "source": "[Официальная документация](https://www.apedroid.com/android-applications/external-keyboard-helper/documentation)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.apedroid.hwkeyboardhelper)"
        }
      ]
    },
    {
      "name": "Автоматизация",
      "items": [
        {
          "name": "⭐ Рекомендуем — ShiroiKuma Jiyūsagyōban",
          "description": "Open-source Android-автоматизация в стиле Tasker: триггеры, задачи, действия, intents, проекты, переменные и ярлыки. APK последнего релиза — для arm64-v8a; отдельный package ID.",
          "source": "[GitHub](https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban)",
          "install": "[GitHub Releases](https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban/releases/latest)"
        },
        {
          "name": "MacroDroid",
          "description": "No-code/low-code автоматизация Android на базе triggers, actions и constraints. Подходит для системных рутин, сети, уведомлений, расписаний и сложных сценариев без написания полноценного приложения.",
          "source": "[Официальный сайт](https://macrodroid.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid)"
        },
        {
          "name": "Automate (LlamaLab)",
          "description": "Мощная визуальная автоматизация на flowchart-блоках. Особенно удобна для сценариев по системным состояниям; есть блоки вроде определения hardware keyboard и смены input method, плюс privileged/ADB-assisted возможности для более глубоких действий. Бесплатной версии хватает для небольших flows в пределах лимита блоков.",
          "source": "[Официальный сайт / документация](https://llamalab.com/automate/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.llamalab.automate)"
        },
        {
          "name": "Automation (Jens Schröder)",
          "description": "Давно развивающийся open-source rule-based automation app с triggers/actions для времени, зарядки, USB, Wi-Fi, Bluetooth, приложений, NFC и других состояний устройства. Лёгкая FOSS-альтернатива коммерческим automation-suite.",
          "source": "[Исходники / официальный Gitea](https://git.server47.de/jens/Automation)",
          "install": "[F-Droid](https://f-droid.org/packages/com.jens.automation2/) · [Google Play](https://play.google.com/store/apps/details?id=com.jens.automation2)"
        },
        {
          "name": "Easer",
          "description": "GPLv3 автоматизация Android на базе events, conditions и operations с расширением через плагины. Архитектура зрелая, но проект развивается медленнее новых альтернатив.",
          "source": "[GitHub](https://github.com/renyuneyun/Easer) · [Сайт проекта](https://renyuneyun.github.io/Easer/)",
          "install": "[F-Droid](https://f-droid.org/packages/ryey.easer/)"
        },
        {
          "name": "ShizukuAutoTask",
          "description": "Open-source помощник для автоматизации, который умеет выполнять задачи через Shizuku/UiAutomation или AccessibilityService. Есть постоянные и одноразовые tasks, запись жестов и инспекция UI-tree.",
          "source": "[GitHub](https://github.com/ITAnt/ShizukuAutoTask)",
          "install": "[Ссылка на сборку проекта](https://fir.xcxwo.com/tasker)"
        }
      ]
    },
    {
      "name": "Терминалы, ADB и SSH",
      "items": [
        {
          "name": "⭐ Рекомендуем — Termux Launcher (PickleHik3)",
          "description": "Независимый terminal-first Android launcher/форк на базе Termux: нативные sessions/windows, рекурсивные split panes и floating panes, layouts, восстановление workspace, улучшенная работа touch/mouse с TUI, scrollback copy mode и keyboard-first shortcuts. Особенно интересен для планшета и desktop-like работы в терминале. **Экспериментальный личный проект:** автор прямо пишет, что проект vibe-coded, и просит security review. Edition `com.termux` заменяет официальный Termux; Nix и VAJ editions могут ставиться рядом.",
          "source": "[GitHub](https://github.com/PickleHik3/termux-launcher) · [Документация](https://picklehik3.github.io/termux-launcher-site/)",
          "install": "[GitHub Releases](https://github.com/PickleHik3/termux-launcher/releases)"
        },
        {
          "name": "Termius",
          "description": "Удобный кроссплатформенный SSH/Mosh/Telnet/SFTP-клиент для удалённых серверов: сохранённые хосты/ключи, port forwarding, встроенный SFTP, несколько терминальных вкладок и мобильный keyboard addon. Хороший SSH-first вариант, когда нужны серверные сессии без локального Linux-окружения на Android.",
          "source": "[Официальный сайт](https://termius.com/) · [Возможности Android](https://www.termius.com/free-ssh-client-for-android)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.server.auditor.ssh.client) · [Страница Android](https://termius.com/download/android)"
        },
        {
          "name": "Mobile SSH",
          "description": "Бесплатный SSH-клиент для Android с закрытым исходным кодом: до восьми одновременных терминальных сессий в сетке с изменяемыми панелями, менеджеры tmux/herdr/Zellij, SFTP, сохранённые профили, промежуточные SSH-серверы и проброс портов. Поддерживает Eternal Terminal для устойчивых удалённых сессий и уведомления, когда Claude Code или Codex требуют внимания.",
          "source": "[Официальный сайт](https://mobile-ssh.github.io/) · [Документация](https://mobile-ssh.github.io/docs/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.github.mobile_ssh)"
        },
        {
          "name": "Termux",
          "description": "Полноценный terminal + Linux package environment на Android. Полезен для SSH, скриптов, Git, Python, локальных сервисов и CLI-инструментов без отдельной Linux-системы.",
          "source": "[GitHub](https://github.com/termux/termux-app)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux/) · [GitHub Releases](https://github.com/termux/termux-app/releases)"
        },
        {
          "name": "aShell You",
          "description": "ADB shell на Android через Shizuku/ADB; привилегии зависят от режима.",
          "source": "[GitHub](https://github.com/DP-Hridayan/aShellYou) · [Официальный источник](https://ashellyou.com/)",
          "install": "[GitHub Releases](https://github.com/DP-Hridayan/aShellYou/releases)"
        },
        {
          "name": "LADB",
          "description": "Локальный ADB shell через Wireless Debugging на Android 11+; совместимость зависит от прошивки.",
          "source": "[GitHub](https://github.com/tytydraco/LADB)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.draco.ladb)"
        },
        {
          "name": "Termux:API",
          "description": "Доступ к функциям Android из скриптов Termux через приложение и пакет termux-api; используйте совместимые каналы подписи.",
          "source": "[GitHub](https://github.com/termux/termux-api)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux.api/)"
        },
        {
          "name": "Termux:Widget",
          "description": "Запуск скриптов Termux с виджетов и ярлыков; используйте совместимый канал подписи.",
          "source": "[GitHub](https://github.com/termux/termux-widget)",
          "install": "[F-Droid](https://f-droid.org/packages/com.termux.widget/)"
        }
      ]
    },
    {
      "name": "Файловые утилиты и редакторы",
      "items": [
        {
          "name": "ZArchiver",
          "description": "Мощный архиватор/файловая утилита с поддержкой 7z, ZIP, RAR и множества других форматов, включая создание, распаковку и просмотр архивов.",
          "source": "[Официальный сайт](https://zdevs.ru/ru/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver)"
        },
        {
          "name": "Leaf (web/PWA)",
          "description": "Офлайн-редактор Markdown и текста; устанавливаемое веб-приложение на Android, не нативный APK.",
          "source": "[Форк](https://github.com/lgg/leaf)",
          "install": "[Веб-редактор](https://lgg.github.io/leaf/editor.html)"
        },
        {
          "name": "SnapCrop",
          "description": "Редактор скриншотов для Android 10+: обнаруживает новые снимки, автоматически обрезает системные панели и рамки, поддерживает аннотации, OCR, скрытие чувствительных данных и длинные скриншоты. Основное редактирование работает офлайн; отдельные функции требуют Accessibility или разрешений на медиа.",
          "source": "[GitHub](https://github.com/SysAdminDoc/SnapCrop)",
          "install": "[GitHub Releases](https://github.com/SysAdminDoc/SnapCrop/releases/latest)"
        }
      ]
    },
    {
      "name": "Сеть, VPN, proxy и обход DPI",
      "items": [
        {
          "name": "⭐ Рекомендуем — v2RayTun",
          "description": "Кроссплатформенный proxy-клиент на Xray для импорта своих конфигов/подписок. Поддерживает современные V2Ray/Xray-протоколы; сам **не продаёт и не предоставляет VPN-серверы**.",
          "source": "[Официальный GitHub (roadmap/releases)](https://github.com/LXST-CODE/v2RayTun) · [Сайт разработчика](https://databridges.tech/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2raytun.android) · [GitHub Releases](https://github.com/LXST-CODE/v2RayTun/releases)"
        },
        {
          "name": "⭐ Рекомендуем — Happ — Proxy Utility",
          "description": "Proxy-клиент на Xray-core с routing и поддержкой VLESS Reality, VMess, Trojan, Shadowsocks, SOCKS и Hysteria2. Проект сам серверы не предоставляет — нужен свой конфиг/подписка.",
          "source": "[GitHub](https://github.com/Happ-proxy/happ-android) · [Официальный сайт](https://happ.su/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.happproxy) · [GitHub APK](https://github.com/Happ-proxy/happ-android/releases/latest)"
        },
        {
          "name": "⭐ Рекомендуем — OneXray",
          "description": "Открытый Xray-клиент с подписками, маршрутизацией и JSON-конфигами; нужен собственный сервер/конфиг.",
          "source": "[GitHub](https://github.com/YuanDevTeam/OneXray)",
          "install": "[GitHub Releases](https://github.com/YuanDevTeam/OneXray/releases)"
        },
        {
          "name": "⭐ Рекомендуем — ByeByeDPI / ByeDPI for Android",
          "description": "Локально запускает ByeDPI и перенаправляет трафик через него для обхода части DPI-фильтрации. Использует Android VPN interface для локального перенаправления, но **не является удалённым VPN-сервисом**: сам по себе не шифрует трафик и не скрывает публичный IP. Root не нужен, поддерживается split tunneling.",
          "source": "[Текущий проект](https://github.com/romanvht/ByeByeDPI) · [оригинальная реализация](https://github.com/dovecoteescapee/ByeDPIAndroid) · [Официальный сайт](https://byebyedpi.xyz/)",
          "install": "[GitHub Releases](https://github.com/romanvht/ByeByeDPI/releases/latest)"
        },
        {
          "name": "sing-box (SFA)",
          "description": "Официальный Android-клиент универсальной proxy-платформы sing-box. Управляет локальными/удалёнными профилями и TUN через Android `VpnService`; хороший выбор для гибкой низкоуровневой multi-protocol настройки.",
          "source": "[Исходники Android](https://github.com/SagerNet/sing-box-for-android) · [core](https://github.com/SagerNet/sing-box) · [Docs](https://sing-box.sagernet.org/clients/android/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.nekohasekai.sfa) · [F-Droid](https://f-droid.org/packages/io.nekohasekai.sfa/) · [GitHub Releases](https://github.com/SagerNet/sing-box/releases)"
        },
        {
          "name": "V2rayGG",
          "description": "V2RayNG-подобный клиент с фокусом на privacy, поддержкой VLESS, VMess, Shadowsocks и продвинутой маршрутизацией/профилями. Google Play называет приложение open source, но заявленная там ссылка на исходники сейчас недоступна (аудит 2026-10-01), поэтому случайный сторонний fork здесь не подставляется.",
          "source": "Заявленная в Google Play ссылка на source сейчас недоступна",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.github.v2raygg)"
        },
        {
          "name": "Shadowrocket for Android (Cross Ltd.)",
          "description": "Android proxy/VPN-клиент со встроенными нодами и поддержкой VMess, VLESS, Trojan, Shadowsocks, Hysteria2, WireGuard, SOCKS/HTTP и subscription import. **Не путать с другим, оригинальным iOS-приложением Shadowrocket.**",
          "source": "Закрытые исходники; подтверждённого публичного source repo не найдено",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2cross.proxy)"
        },
        {
          "name": "Tailscale",
          "description": "Open-source Android-клиент для identity-aware mesh/overlay сети на WireGuard. Отлично подходит для безопасного доступа к своим устройствам, homelab и приватным сетям; это не обычный V2Ray subscription-клиент.",
          "source": "[GitHub](https://github.com/tailscale/tailscale-android) · [Официальный сайт](https://tailscale.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.tailscale.ipn) · [официальные APK](https://pkgs.tailscale.com/stable/#android)"
        },
        {
          "name": "V2BOX",
          "description": "Multi-protocol proxy-клиент с VLESS/VMess, Shadowsocks, Trojan, SSH, Hysteria/Hysteria2, Reality и импортом подписок. Закрытый клиент HexaSoftware.",
          "source": "[Сайт разработчика](https://hexasoftware.dev/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box)"
        },
        {
          "name": "V2Ray Client+ (V2ray VPN Client: Xray Vless)",
          "description": "Лёгкий V2Ray/Xray-клиент с фокусом на VLESS Reality / XTLS RPRX Vision, импортом `vless://` и QR. Подходит, если нужен простой VLESS-клиент без огромного UI.",
          "source": "Закрытые исходники; подтверждённого публичного source repo не найдено",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.v2ray.client)"
        },
        {
          "name": "Hiddify",
          "description": "Open-source мультиплатформенный клиент на sing-box: TUN mode, auto node selection, remote profiles и поддержка VLESS/VMess/Reality/Hysteria2/TUIC/SSH/WireGuard и популярных форматов подписок.",
          "source": "[GitHub](https://github.com/hiddify/hiddify-app) · [Официальный сайт](https://hiddify.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=app.hiddify.com) · [GitHub Releases](https://github.com/hiddify/hiddify-app/releases/latest)"
        },
        {
          "name": "Outline Client",
          "description": "Open-source клиент для Outline Server, при этом **полностью совместим и с обычными Shadowsocks-серверами**. Хороший простой вариант для Shadowsocks-oriented схемы клиент/сервер.",
          "source": "[GitHub](https://github.com/OutlineFoundation/outline-apps) · [Официальный сайт](https://getoutline.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.outline.android.client) · [официальный прямой APK](https://developer.getoutline.org/download-links/)"
        },
        {
          "name": "WG Tunnel",
          "description": "Клиент WireGuard/AmneziaWG с маршрутизацией по приложениям и автоматическим управлением; занимает VPN-слот.",
          "source": "[GitHub](https://github.com/wgtunnel/android) · [Официальный источник](https://wgtunnel.com/)",
          "install": "[GitHub Releases](https://github.com/wgtunnel/android/releases)"
        },
        {
          "name": "WireGuard (official)",
          "description": "Официальный клиент WireGuard; нужен собственный конфиг туннеля.",
          "source": "[GitHub](https://github.com/WireGuard/wireguard-android) · [Официальный источник](https://git.zx2c4.com/wireguard-android/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wireguard.android)"
        },
        {
          "name": "Orbot",
          "description": "Маршрутизация через Tor для приложений или устройства; VPN-режим конфликтует с другими VPN.",
          "source": "[GitHub](https://github.com/guardianproject/orbot-android) · [Официальный источник](https://orbot.app/)",
          "install": "[GitHub Releases](https://github.com/guardianproject/orbot-android/releases)"
        },
        {
          "name": "WINGS V",
          "description": "Открытый клиент Xray/VLESS, WireGuard, AmneziaWG и VK TURN; маршрутизация по приложениям, профили, плитки быстрых настроек и раздача VPN. При использовании Guardian учитывайте телеметрию и удалённое управление.",
          "source": "[GitHub](https://github.com/WINGS-N/WINGSV)",
          "install": "[GitHub Releases](https://github.com/WINGS-N/WINGSV/releases)"
        },
        {
          "name": "RKNHardering",
          "description": "Проверяет Android-устройство на признаки, по которым приложения могут обнаружить VPN/proxy: интерфейсы, маршруты, DNS, несовпадения публичного IP, локальные proxy, установленные VPN-приложения и другие сигналы. Полезен, чтобы понять, что другое приложение потенциально может узнать о вашем сетевом окружении.",
          "source": "[GitHub](https://github.com/xtclovver/RKNHardering)",
          "install": "[GitHub Releases](https://github.com/xtclovver/RKNHardering/releases/latest) · [F-Droid](https://f-droid.org/packages/com.notcvnt.rknhardering/)"
        },
        {
          "name": "Rethink DNS + Firewall + VPN",
          "description": "DNS, файрвол, монитор соединений и маршрутизация через WireGuard; занимает VPN-слот.",
          "source": "[GitHub](https://github.com/celzero/rethink-app) · [Официальный источник](https://rethinkfirewall.com/)",
          "install": "[GitHub Releases](https://github.com/celzero/rethink-app/releases)"
        },
        {
          "name": "PCAPdroid",
          "description": "Монитор соединений и PCAP без root с привязкой к приложениям; локальный VPN конфликтует с другими VPN.",
          "source": "[GitHub](https://github.com/emanuele-f/PCAPdroid) · [Официальный источник](https://emanuele-f.github.io/PCAPdroid/)",
          "install": "[GitHub Releases](https://github.com/emanuele-f/PCAPdroid/releases)"
        },
        {
          "name": "TrackerControl",
          "description": "Просмотр и блокировка трекеров через локальный VPN; не заменяет удалённый VPN.",
          "source": "[GitHub](https://github.com/TrackerControl/tracker-control-android) · [Официальный источник](https://trackercontrol.org/)",
          "install": "[GitHub Releases](https://github.com/TrackerControl/tracker-control-android/releases)"
        },
        {
          "name": "AdAway",
          "description": "Блокировка рекламы через hosts с root или локальный VPN; второй режим занимает VPN-слот.",
          "source": "[GitHub](https://github.com/AdAway/AdAway) · [Официальный источник](https://adaway.org/)",
          "install": "[GitHub Releases](https://github.com/AdAway/AdAway/releases)"
        }
      ]
    },
    {
      "name": "Android Auto и автомобильные head units",
      "items": [
        {
          "name": "Fermata Auto / Fermata Media Player",
          "description": "Open-source медиаплеер с аудио, видео, IPTV, плейлистами и поддержкой Android Auto. Полезен, если возможностей штатных Android Auto media apps недостаточно.",
          "source": "[GitHub](https://github.com/AndreyPavlenko/Fermata)",
          "install": "[GitHub Releases](https://github.com/AndreyPavlenko/Fermata/releases/latest)"
        },
        {
          "name": "Headunit Reloaded (HUR)",
          "description": "Превращает Android-планшет или магнитолу в **Android Auto receiver/emulator**. Полезен для DIY head unit и планшета в автомобиле. Актуальное поведение USB/беспроводного подключения зависит от версии Android Auto и конкретного устройства — проверяйте текущие release notes в Google Play.",
          "source": "[Исторические GPL-исходники](https://github.com/borconi/headunit) *(legacy-код; не стоит считать его исходниками текущей Play-сборки)* · [официальная support-тема](https://forum.xda-developers.com/t/android-4-1-headunit-reloaded-for-android-auto-with-wifi.3432348/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=gb.xxy.hr)"
        },
        {
          "name": "KingInstaller",
          "description": "Устанавливает APK с installer metadata так, чтобы Android/Android Auto мог воспринимать их как установленные из Play Store. В актуальных версиях есть classic, Shizuku и root-assisted методы. Совместимость зависит от ROM и версии Android Auto.",
          "source": "[GitHub](https://github.com/fcaronte/KingInstaller)",
          "install": "[GitHub Releases](https://github.com/fcaronte/KingInstaller/releases)"
        },
        {
          "name": "AAStore (Android Auto Store)",
          "description": "**Deprecated.** Устаревший установщик сторонних Android Auto-приложений. Вместо него используйте AAAD; совместимость зависит от версии Android Auto.",
          "source": "[Legacy GitHub](https://github.com/croccio/Android-Auto-Store)",
          "install": "Не рекомендуется; см. AAAD"
        },
        {
          "name": "AAAD (Android Auto Apps Downloader)",
          "description": "Установка сторонних приложений для Android Auto вне Google Play. Есть ограничения бесплатной версии; совместимость зависит от версии Android Auto.",
          "source": "[GitHub](https://github.com/shmykelsa/AAAD)",
          "install": "[GitHub Releases](https://github.com/shmykelsa/AAAD/releases/latest)"
        },
        {
          "name": "YT Auto",
          "description": "Открытый клиент YouTube для Android Auto с управлением с телефона, историей, подписками и настройками воспроизведения. Android 10+. Совместимость зависит от версии Android Auto. Видео — только на безопасной стоянке.",
          "source": "[GitHub](https://github.com/begati/yt-auto)",
          "install": "[GitHub Releases](https://github.com/begati/yt-auto/releases/latest)"
        }
      ]
    },
    {
      "name": "Медиа, звук и стриминг",
      "items": [
        {
          "name": "⭐ Рекомендуем — CenturyPlay",
          "description": "Передача системного звука Android на AirPlay-колонки; захват и совместимость зависят от устройства и версии Android.",
          "source": "[Оригинал](https://github.com/g8row/centuryplay) · [Форк](https://github.com/lgg/centuryplay)",
          "install": "[Проект / релизы](https://github.com/g8row/centuryplay/releases)"
        },
        {
          "name": "YouTube ReVanced / ReVanced Manager",
          "description": "Open-source платформа для патчинга Android-приложений. Чаще всего используется для сборки кастомизированного YouTube-клиента с нужными патчами. Лучше использовать официальный Manager и патчить совместимый APK самостоятельно, а не скачивать случайные pre-patched APK.",
          "source": "[GitHub](https://github.com/ReVanced/revanced-manager) · [Официальный сайт](https://revanced.app/)",
          "install": "[Официальная загрузка](https://revanced.app/download) · [GitHub Releases](https://github.com/ReVanced/revanced-manager/releases/latest) · [Vanced.to APK (сторонний источник)](https://vanced.to/revanced-manager#download-apk)"
        },
        {
          "name": "Universal Patch Manager",
          "description": "Open-source альтернатива ReVanced Manager для патчинга на устройстве с ReVanced, Morphe и Reseam. Сохраняет профили патчей, поддерживает плагины загрузки APK, пакетный патчинг и автоматический повторный патчинг выбранных приложений при обновлении наборов патчей, с опциональной установкой через Shizuku. Требуется первоначальная настройка; используйте доверенные источники APK и патчей.",
          "source": "[GitHub](https://github.com/Jman-Github/Universal-Patch-Manager)",
          "install": "[GitHub Releases](https://github.com/Jman-Github/Universal-Patch-Manager/releases/latest)"
        },
        {
          "name": "ReVanced GmsCore",
          "description": "Форк microG от ReVanced для **non-root пропатченных Google-приложений**. Он рассчитан на работу рядом с обычными Google Play Services и нужен именно тогда, когда ReVanced-патч явно требует “GmsCore support”.",
          "source": "[GitHub](https://github.com/ReVanced/GmsCore)",
          "install": "[GitHub Releases](https://github.com/ReVanced/GmsCore/releases/latest)"
        },
        {
          "name": "microG Services (upstream)",
          "description": "Свободная open-source замена реализации Google Play Services API — в первую очередь для ROM/устройств, где обычные Google Play Services отсутствуют или намеренно не используются. **Это не то же самое, что ReVanced GmsCore.**",
          "source": "[GitHub](https://github.com/microg/GmsCore) · [Официальный сайт](https://microg.org/)",
          "install": "[Официальная инструкция загрузки](https://github.com/microg/GmsCore/wiki/Downloads) · [GitHub Releases](https://github.com/microg/GmsCore/releases/latest)"
        },
        {
          "name": "AirMusic Pro",
          "description": "Полная платная версия AirMusic. Передаёт звук почти из любого Android-приложения на AirPlay/AirPlay 2, Sonos, Chromecast, DLNA, HEOS, Roku, Fire TV и другие receivers по локальной сети. Это **разовая покупка**, без отдельного аккаунта AirMusic и без подписки. Само Android-приложение не публикуется как open source; отдельно есть официальный Magisk-модуль для опционального root-захвата аудио.",
          "source": "[Официальный сайт](https://www.airmusic.app/) · [официальный Magisk-модуль](https://github.com/Magisk-Modules-Repo/airmusic)",
          "install": "[Google Play — Pro](https://play.google.com/store/apps/details?id=app.airmusic.pro)"
        },
        {
          "name": "AirMusic Trial",
          "description": "Бесплатная trial-версия, чтобы **до покупки Pro** проверить совместимость AirMusic с конкретным телефоном, приложениями и колонками/ресиверами. По назначению это тот же стриминг, но после 10 минут воспроизведения в звук добавляются тестовые сигналы; после перезапуска AirMusic начинается новый 10-минутный тестовый период.",
          "source": "[Официальный сайт](https://www.airmusic.app/)",
          "install": "[Google Play — Trial](https://play.google.com/store/apps/details?id=app.airmusic.trial)"
        },
        {
          "name": "AudioRelay",
          "description": "Передаёт звук ПК на Android, позволяет использовать Android-телефон как микрофон для ПК или отправлять Android-аудио на другое устройство. Работает по Wi-Fi и USB и удобен для самодельной low-latency аудиомаршрутизации.",
          "source": "[Официальный сайт](https://audiorelay.net/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.azefsw.audioconnect) · [Desktop downloads](https://audiorelay.net/downloads)"
        },
        {
          "name": "Cider",
          "description": "Коммерческий альтернативный клиент Apple Music; для Android-беты может требоваться покупка/аккаунт. Исходники v1 не относятся к текущему Android-клиенту.",
          "source": "[Официальный сайт](https://cider.sh/)",
          "install": "[Скачать для Android](https://cider.sh/downloads/android)"
        },
        {
          "name": "VLC",
          "description": "Открытый медиаплеер для локальных файлов и сетевых потоков, включая редкие форматы; Android и Android TV.",
          "source": "[Официальный сайт](https://www.videolan.org/vlc/download-android.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.videolan.vlc) · [Официальный APK](https://download.videolan.org/pub/videolan/vlc-android/last/)"
        }
      ]
    },
    {
      "name": "NFC и RFID",
      "items": [
        {
          "name": "MIFARE Classic Tool (MCT)",
          "description": "Низкоуровневая Android NFC-утилита для чтения, записи, анализа, ключей и дампов **MIFARE Classic** меток. Очень полезна для исследования совместимых карт и тегов.",
          "source": "[GitHub](https://github.com/ikarus23/MifareClassicTool)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=de.syss.MifareClassicTool) · [F-Droid](https://f-droid.org/packages/de.syss.MifareClassicTool/) · [официальный APK](https://www.icaria.de/mct/releases/)"
        },
        {
          "name": "RFID Tools (RRG)",
          "description": "Android frontend/toolkit для внешнего RFID/NFC-железа, включая Proxmark3 RDV4, ACR122U, Chameleon Mini и устройства класса PN532.",
          "source": "[GitHub](https://github.com/RfidResearchGroup/RFIDtools)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.rfidresearchgroup.rfidtools) · [GitHub Releases](https://github.com/RfidResearchGroup/RFIDtools/releases)"
        },
        {
          "name": "NFC Tools",
          "description": "Удобный general-purpose NFC reader/writer для NDEF-тегов и обычных tag workflows. Лучше подходит для повседневных NFC-меток, чем для low-level MIFARE-исследований.",
          "source": "[Официальный сайт](https://www.wakdev.com/en/apps.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wakdev.wdnfc)"
        },
        {
          "name": "NFC Tools Pro",
          "description": "Платная редакция NFC Tools с тем же простым read/write workflow и расширенным набором возможностей Wakdev. Полезна, если бесплатная версия уже подходит и нужен Pro-набор.",
          "source": "[Официальный сайт](https://www.wakdev.com/en/apps.html)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.wakdev.nfctools.pro)"
        },
        {
          "name": "NFC TagWriter by NXP",
          "description": "Официальное приложение NXP для записи NDEF-данных: контактов, URL/закладок, текста, Wi-Fi/Bluetooth handover и других записей на NFC-теги.",
          "source": "[Официальная страница NXP](https://www.nxp.com/design/design-center/software/rfid-developer-resources/nfc-tagwriter-app-by-nxp%3ANFC-TAGWRITER)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.nxp.nfc.tagwriter)"
        },
        {
          "name": "NFC TagInfo by NXP",
          "description": "Диагностическая утилита NXP для определения технологии NFC/RFID-тега и просмотра поддерживаемой информации. Хороший первый шаг, когда тип тега ещё неизвестен.",
          "source": "[NXP Apps](https://www.nxp.com/pages/nxp-applications%3ANXP-APPS)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.nxp.taginfolite)"
        },
        {
          "name": "MIFARE Ultralight Tool",
          "description": "Специализированный reader/writer/scanner для MIFARE Ultralight и распространённых NTAG-вариантов.",
          "source": "[MTools Tec](https://shop.mtoolstec.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.mtoolstec.mifareultralighttool)"
        },
        {
          "name": "Chameleon Ultra GUI (CU GUI)",
          "description": "Open-source кроссплатформенный контроллер Chameleon Ultra/Lite по USB-OTG или BLE: firmware update, чтение/запись карт, saved cards/dictionaries и recovery ключей.",
          "source": "[GitHub](https://github.com/GameTec-live/ChameleonUltraGUI) · [Docs](https://gametec-live.com/ChameleonUltraGUI/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=io.chameleon.ultra) · [GitHub Releases](https://github.com/GameTec-live/ChameleonUltraGUI/releases)"
        },
        {
          "name": "PCR532",
          "description": "Инструменты для работы с железом PCR532/PN532. Текущая страница PCR532 у MTools Tec рекомендует MTools, MTools BLE и RFID Tools; отдельно существует более новый независимый open-source Android-клиент/rewrite для PCR532 Pro/совместимого PN532.",
          "source": "[Страница PCR532](https://shop.mtoolstec.com/product/pcr532) · [community Android client](https://github.com/touzi/PCR532)",
          "install": "[Community project](https://github.com/touzi/PCR532)"
        },
        {
          "name": "MTools",
          "description": "NFC/RFID-утилита для чтения, записи и анализа MIFARE Classic/Ultralight через NFC телефона либо внешние ACR122U/PN532-class readers.",
          "source": "[MTools Tec](https://shop.mtoolstec.com/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=tk.toolkeys.mtools)"
        },
        {
          "name": "MTools BLE",
          "description": "All-in-one BLE/external-reader приложение для PN532 BLE, PCR532, Chameleon Ultra/Lite и похожего железа: MIFARE/DESFire/APDU, dumps/keys и firmware tools.",
          "source": "[MTools docs](https://docs.mtoolstec.com/help-and-info-mtools-lite)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.mtoolstec.mtoolsLite)"
        }
      ]
    },
    {
      "name": "Игры и бесплатные альтернативы",
      "items": [
        {
          "name": "Lichess",
          "description": "Полностью бесплатная/libre open-source шахматная платформа: онлайн-игры, puzzles, анализ, studies, турниры и Stockfish. Сильная альтернатива без подписки для тех, кому не нужна платная экосистема Chess.com.",
          "source": "[GitHub](https://github.com/lichess-org/mobile) · [Официальный сайт](https://lichess.org/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.lichess.mobileV2)"
        }
      ]
    },
    {
      "name": "Браузеры",
      "items": [
        {
          "name": "Google Chrome",
          "description": "Браузер Chromium с синхронизацией; десктопные расширения в стандартном Chrome для Android недоступны.",
          "source": "[Официальный сайт](https://www.google.com/chrome/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=com.android.chrome)"
        },
        {
          "name": "Firefox",
          "description": "Открытый браузер с поддерживаемыми на Android расширениями, настройками приватности и синхронизацией.",
          "source": "[Официальный сайт](https://www.mozilla.org/firefox/)",
          "install": "[Google Play](https://play.google.com/store/apps/details?id=org.mozilla.firefox)"
        },
        {
          "name": "Comet",
          "description": "Браузер с ИИ-помощником и блокировкой рекламы; облачные функции могут обрабатывать данные просмотра. Проверьте разрешения.",
          "source": "[Официальный сайт](https://www.perplexity.ai/comet)",
          "install": "[Скачать для Android](https://www.perplexity.ai/comet)"
        }
      ]
    }
  ],
  "guides": {
    "en": [
      {
        "name": "Use another Android device as a real wireless secondary display",
        "path": "guides/android-wireless-secondary-display.md",
        "description": "Creates an independent Android virtual display, streams it to another phone/tablet with touch input, and can keep working alongside vendor desktop/PC modes. Includes the Lenovo PC Mode workaround and the Shizuku/MediaTek issue we hit in testing."
      }
    ],
    "ru": [
      {
        "name": "Использовать другое Android-устройство как настоящий беспроводной второй экран",
        "path": "guides/android-wireless-secondary-display-ru.md",
        "description": "Создаёт независимый Android virtual display, стримит его на другой телефон/планшет с тач-управлением и может работать одновременно с фирменными desktop/PC mode. Включает найденный workaround для Lenovo PC Mode и проблему Shizuku/MediaTek, с которой мы столкнулись."
      }
    ]
  }
};

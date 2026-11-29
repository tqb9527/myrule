// Clash / Mihomo 覆写脚本 (已移除订阅链接，适合上传至 GitHub)

function main(config) {
  // 1. 基础与 GeoX 配置
  config["ipv6"] = false;
  config["unified-delay"] = true;
  config["tcp-concurrent"] = true;
  config["keep-alive-idle"] = 30;
  config["keep-alive-interval"] = 15;
  config["geodata-mode"] = true;
  config["port"] = 7890;

  config["geox-url"] = {
    // 二选一：轻量 207 KB / 全量 15.7 MB
    geoip: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip-lite.dat",
    // 二选一：轻量 173 KB / 全量 4.16 MB
    geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat",
    // 四选一：轻量 398 KB / 轻量 396 KB / 全量 8.04 MB / 全量 7.28 MB
    mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/country.mmdb",
    // 轻量 8.65 MB
    asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb",
  };

  config["profile"] = {
    "store-selected": true,
    "store-fake-ip": true,
  };

  // 2. DNS 配置 (fake-ip)
  config["dns"] = {
    enable: true,
    ipv6: false,
    "cache-algorithm": "arc",
    "enhanced-mode": "fake-ip",
    listen: "0.0.0.0:1053",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-range6": "fd6c:91f3:2b7a::/48",
    "fake-ip-filter-mode": "rule",
    "respect-rules": true,
    "prefer-h3": false,
    "fake-ip-filter": [
      "RULE-SET,wechat,real-ip",
      "RULE-SET,private,real-ip",
      "RULE-SET,category-pt,real-ip",
      "RULE-SET,tracker,real-ip",
      "RULE-SET,apple@cn,real-ip",
      "RULE-SET,cn,real-ip",
      "RULE-SET,cloudflare@cn,real-ip",
      "RULE-SET,microsoft@cn,real-ip",
    ],
    "nameserver-policy": {
      "+.icloud.com": "119.29.29.29",
      "+.icloud.com.cn": "119.29.29.29",
      "+.tencent.com": "119.29.29.29",
      "+.weixin.com": "119.29.29.29",
    },
    "default-nameserver": [
      "223.5.5.5",
      "119.29.29.29",
    ],
    "proxy-server-nameserver": [
      "https://223.5.5.5/dns-query",
      "https://119.29.29.29/dns-query",
    ],
    nameserver: [
      "https://223.5.5.5/dns-query",
      "https://119.29.29.29/dns-query",
    ],
  };

  // 3. 嗅探配置
  config["sniffer"] = {
    enable: true,
    "parse-pure-ip": true,
    "force-dns-mapping": true,
    "override-destination": true,
    sniff: {
      HTTP: {
        ports: ["80", "8080-8880"],
        "override-destination": true,
      },
      TLS: {
        ports: ["443", "8443"],
      },
      QUIC: {
        ports: ["443", "8443", "4433"],
      },
    },
  };

  // 4. 代理提供者 (机场订阅 - 请在使用时填入自己的订阅链接)
  const nodeParam = {
    type: "http",
    interval: 3600,
    proxy: "DIRECT",
    "health-check": {
      enable: true,
      url: "http://www.apple.com/library/test/success.html",
      interval: 300,
      lazy: true,
    },
  };

  config["proxy-providers"] = {
    JMS: {
      ...nodeParam,
      url: "", // 已移除订阅链接，使用时填入你的订阅地址
      "user-agent": "clash.meta.mihomo",
      override: {
        udp: true,
        "proxy-name": [
          { pattern: ".*s1\\.portablesubmarines\\.com.*", target: " 🇺🇸 美国s1" },
          { pattern: ".*s2\\.portablesubmarines\\.com.*", target: " 🇺🇸 美国s2" },
          { pattern: ".*s3\\.portablesubmarines\\.com.*", target: " 🇺🇸 美国s3" },
          { pattern: ".*s4\\.portablesubmarines\\.com.*", target: " 🇯🇵 日本s4" },
          { pattern: ".*s5\\.portablesubmarines\\.com.*", target: " 🇳🇱 荷兰s5" },
          { pattern: ".*s801\\.portablesubmarines\\.com.*", target: " 🇺🇸 美国s801" },
        ],
      },
    },
  };

  // 5. 策略组模板与代理组
  const selectBase = {
    type: "select",
    "include-all": true,
  };

  const fallBackBase = {
    type: "fallback",
    interval: 120,
    lazy: true,
    "empty-fallback": "REJECT",
    url: "http://www.apple.com/library/test/success.html",
    "disable-udp": false,
    timeout: 2000,
    "max-failed-times": 4,
    hidden: true,
  };

  const fDirectProxies = ["DIRECT", " 🇳🇱 荷兰s5", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇯🇵 日本s4", " 🇺🇸 美国s801"];
  const asProxies = ["🇺🇳 亚太秩序优先", " 🇳🇱 荷兰s5", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇯🇵 日本s4", " 🇺🇸 美国s801"];
  const asManualProxies = ["🇺🇳 亚太手动选择", " 🇳🇱 荷兰s5", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇯🇵 日本s4", " 🇺🇸 美国s801"];
  const usProxies = ["🇺🇸 美区秩序优先", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇺🇸 美国s801"];
  const usManualProxies = ["🇺🇸 美区手动选择", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇺🇸 美国s801"];
  const aiProxies = ["⚛️ AI秩序优先", " 🇺🇸 美国s3", " 🇺🇸 美国s1"];
  const aiManualProxies = ["⚛️ AI手动选择", " 🇺🇸 美国s3", " 🇺🇸 美国s1"];

  const makeSelectGroup = (name, proxies, icon) => {
    const group = {
      name,
      type: "select",
      proxies,
    };
    if (icon) group.icon = icon;
    return group;
  };

  config["proxy-groups"] = [
    // 总模式
    makeSelectGroup("🇺🇳 亚太手动选择", asProxies),
    makeSelectGroup("🇺🇸 美区手动选择", usProxies),
    makeSelectGroup("⚛️ AI手动选择", aiProxies),

    // 故障转移分组策略
    {
      ...fallBackBase,
      name: "🇺🇳 亚太秩序优先",
      hidden: true,
      proxies: [" 🇳🇱 荷兰s5", " 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇯🇵 日本s4", " 🇺🇸 美国s801"],
    },
    {
      ...fallBackBase,
      name: "🇺🇸 美区秩序优先",
      hidden: true,
      proxies: [" 🇺🇸 美国s2", " 🇺🇸 美国s3", " 🇺🇸 美国s1", " 🇺🇸 美国s801"],
    },
    {
      ...fallBackBase,
      name: "⚛️ AI秩序优先",
      hidden: true,
      proxies: [" 🇺🇸 美国s3", " 🇺🇸 美国s1"],
    },

    // WeChat & 工具 & 漏网之鱼
    makeSelectGroup("WeChat", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/WeChat.png"),
    makeSelectGroup("Speedtest", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Speedtest.png"),
    makeSelectGroup("PT和BT下载", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Server.png"),
    makeSelectGroup("漏网之鱼", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Final.png"),

    // AI 相关服务
    makeSelectGroup("AI集合", aiManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Siri.png"),
    makeSelectGroup("Gemini", aiManualProxies, "https://raw.githubusercontent.com/jennieveloramae/NetKit/main/icon/apps/Gemini.png"),
    makeSelectGroup("ChatGPT", aiManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/ChatGPT.png"),

    // 国内
    makeSelectGroup("Apple", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Apple.png"),
    makeSelectGroup("Bilibili", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/bilibili.png"),
    makeSelectGroup("Microsoft", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Microsoft.png"),

    // 国外
    makeSelectGroup("GitHub", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/GitHub.png"),
    makeSelectGroup("Cloudflare", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Cloudflare.png"),
    makeSelectGroup("Google", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Google.png"),
    makeSelectGroup("YouTube", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/YouTube.png"),
    makeSelectGroup("国外媒体集合", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/YouTube_Music.png"),

    // 社交平台策略
    makeSelectGroup("Telegram", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Telegram.png"),
    makeSelectGroup("Whatsapp", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/WeChat.png"),
    makeSelectGroup("Twitter", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/X.png"),
    makeSelectGroup("Instagram", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Instagram.png"),
    makeSelectGroup("Facebook", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Facebook.png"),
    makeSelectGroup("国外社交集合", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Global.png"),

    // 音视频
    makeSelectGroup("Spotify", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Spotify.png"),
    makeSelectGroup("Netflix", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Netflix.png"),
    makeSelectGroup("TikTok", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/TikTok.png"),
    makeSelectGroup("Porn", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Pornhub.png"),
    makeSelectGroup("HBO", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/HBO_Max.png"),
    makeSelectGroup("Emby", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Emby.png"),
    makeSelectGroup("Disney", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Disney.png"),

    // 港台媒体
    makeSelectGroup("港台媒体", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/TVB.png"),

    // 游戏服务
    makeSelectGroup("Xbox", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Xbox.png"),
    makeSelectGroup("Steam", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Steam.png"),
    makeSelectGroup("Nintendo", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Nintendo.png"),
    makeSelectGroup("PlayStation", usManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/PlayStation_1.png"),

    // 兜底
    makeSelectGroup("国外网站", asManualProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/United_Nations.png"),
    makeSelectGroup("国内网站", fDirectProxies, "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/China.png"),

    // 节点分组策略 (国家/地区过滤)
    { ...selectBase, name: " 🇺🇸 美国s1", hidden: true, filter: "(?i)s1" },
    { ...selectBase, name: " 🇺🇸 美国s2", hidden: true, filter: "(?i)s2" },
    { ...selectBase, name: " 🇺🇸 美国s3", hidden: true, filter: "(?i)s3" },
    { ...selectBase, name: " 🇯🇵 日本s4", hidden: true, filter: "(?i)s4" },
    { ...selectBase, name: " 🇳🇱 荷兰s5", hidden: true, filter: "(?i)s5" },
    { ...selectBase, name: " 🇺🇸 美国s801", hidden: true, filter: "(?i)s801" },
  ];

  // 6. 规则集模块 (rule-providers)
  const ipProvider = (url) => ({
    type: "http",
    interval: 86400,
    behavior: "ipcidr",
    format: "mrs",
    url,
  });

  const domainProvider = (url) => ({
    type: "http",
    interval: 86400,
    behavior: "domain",
    format: "mrs",
    url,
  });

  config["rule-providers"] = {
    // 域名规则集
    private: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs"),

    // 微信直连
    wechat: domainProvider("https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/mrs/Wechat_domain.mrs"),
    wechat_ip: ipProvider("https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/mrs/Wechat_ip.mrs"),

    // PT/BT规则集
    "category-pt": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-pt.mrs"),
    tracker: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tracker.mrs"),

    // AI域名规则集
    gemini: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google-gemini.mrs"),
    openai: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/openai.mrs"),
    "category-ai-!cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs"),

    // 国内域名规则集
    cn: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs"),
    bilibili: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/bilibili.mrs"),
    "apple@cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple@cn.mrs"),
    "microsoft@cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft@cn.mrs"),

    // 国外域名规则集
    google: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs"),
    youtube: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/youtube.mrs"),
    "category-media": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-media.mrs"),
    github: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs"),
    cloudflare: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cloudflare.mrs"),
    "cloudflare@cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cloudflare@cn.mrs"),
    apple: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple.mrs"),
    microsoft: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft.mrs"),

    // External 域名规则集
    gfw: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/gfw.mrs"),
    "geolocation-!cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs"),

    // 社交规则集
    whatsapp: domainProvider("https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/whatsapp.mrs"),
    telegram: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/telegram.mrs"),
    twitter: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/twitter.mrs"),
    instagram: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/instagram.mrs"),
    facebook: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/facebook.mrs"),
    "media-!cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-social-media-!cn.mrs"),

    // 音视频
    spotify: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/spotify.mrs"),
    netflix: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/netflix.mrs"),
    tiktok: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tiktok.mrs"),
    porn: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-porn.mrs"),
    hbo: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/hbo.mrs"),
    emby: domainProvider("https://github.com/666OS/rules/raw/release/mihomo/domain/Emby.mrs"),
    disney: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/disney.mrs"),

    // 港台媒体
    viu: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/viu.mrs"),
    mytvsuper: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/mytvsuper.mrs"),
    tvb: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tvb.mrs"),
    kktv: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/kktv.mrs"),
    litv: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/litv.mrs"),
    "bilibili%40!cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/bilibili%40!cn.mrs"),

    // 测速服务
    speedtest: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/speedtest.mrs"),

    // 游戏服务
    xbox: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/xbox.mrs"),
    "steam@cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam@cn.mrs"),
    steam: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam.mrs"),
    "nintendo@cn": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/nintendo@cn.mrs"),
    nintendo: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/nintendo.mrs"),
    playstation: domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/playstation.mrs"),

    // IP 规则集 (GeoIP / 内网 / 企业)
    cn_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs"),
    private_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/private.mrs"),
    google_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/google.mrs"),
    telegram_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/telegram.mrs"),
    twitter_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/twitter.mrs"),
    facebook_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/facebook.mrs"),
    netflix_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/netflix.mrs"),
    cloudflare_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/cloudflare.mrs"),
    apple_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/apple.mrs"),
    emby_ip: ipProvider("https://github.com/666OS/rules/raw/release/mihomo/ip/Emby.mrs"),

    // 广告规则集
    "category-ads-all": domainProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ads-all.mrs"),
    ad_ip: ipProvider("https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/ad.mrs"),
  };

  // 7. 分流匹配规则 (rules)
  config["rules"] = [
    // 自定规则
    "DOMAIN-SUFFIX,ro.hongkakeji.com,DIRECT",
    "DOMAIN-SUFFIX,msmp.abchina.com.cn,REJECT",
    "DOMAIN-SUFFIX,984degree.com,DIRECT",
    "DOMAIN-SUFFIX,jmssub.net,DIRECT",
    "DOMAIN-KEYWORD,jmssub,DIRECT",

    // 1. 内网与私有网络 (直连)
    "RULE-SET,private,DIRECT",

    // 2. PT/BT直连
    "RULE-SET,tracker,PT和BT下载,no-resolve",
    "RULE-SET,category-pt,PT和BT下载,no-resolve",

    // 2.1 wechat
    "RULE-SET,wechat,WeChat",
    "RULE-SET,wechat_ip,DIRECT,no-resolve",

    // 3. 广告拦截 (最高优先级)
    "RULE-SET,category-ads-all,REJECT",
    "RULE-SET,ad_ip,REJECT,no-resolve",

    // 4. biliapi港B站 & 4.1 哔哩哔哩
    "RULE-SET,bilibili%40!cn,港台媒体",
    "RULE-SET,bilibili,Bilibili",

    // 5. Apple
    "RULE-SET,apple@cn,DIRECT",
    "RULE-SET,apple,Apple",

    // 6. 港台媒体
    "RULE-SET,mytvsuper,港台媒体",
    "RULE-SET,viu,港台媒体",
    "RULE-SET,tvb,港台媒体",
    "RULE-SET,kktv,港台媒体",
    "RULE-SET,litv,港台媒体",

    // 7. APPLEAI指定域名
    "DOMAIN,guzzoni.apple.com,AI集合",
    "DOMAIN,mask-api.fe.apple-dns.net,AI集合",
    "DOMAIN,mask-api.icloud.com,AI集合",
    "DOMAIN,mask-t.apple-dns.net,AI集合",
    "DOMAIN,mask.apple-dns.net,AI集合",
    "DOMAIN-SUFFIX,apple-relay.apple.com,AI集合",
    "DOMAIN-SUFFIX,apple-relay.cloudflare.com,AI集合",
    "DOMAIN-SUFFIX,apple-relay.fastly-edge.com,AI集合",
    "DOMAIN-SUFFIX,apple-relay.mask.apple-dns.net,AI集合",
    "DOMAIN-SUFFIX,cp4.cloudflare.com,AI集合",
    "DOMAIN-SUFFIX,gateway.icloud.com,AI集合",
    "DOMAIN-SUFFIX,gspe1-ssl.ls.apple.com,AI集合",
    "DOMAIN-SUFFIX,ls.apple.com,AI集合",
    "DOMAIN-SUFFIX,mask-h2.icloud.com,AI集合",
    "DOMAIN-SUFFIX,mask.icloud.com,AI集合",
    "DOMAIN-SUFFIX,smoot.apple.com,AI集合",
    "DOMAIN-SUFFIX,apps.mzstatic.com,AI集合",

    // 7.1 AI 相关服务
    "RULE-SET,gemini,Gemini",
    "RULE-SET,openai,ChatGPT",
    "RULE-SET,category-ai-!cn,AI集合",

    // 8. Cloudflare 相关
    "RULE-SET,cloudflare@cn,DIRECT",
    "RULE-SET,cloudflare,Cloudflare",

    // 9. 国外媒体 (分流)
    "RULE-SET,github,GitHub",
    "RULE-SET,porn,Porn",
    "RULE-SET,hbo,HBO",
    "RULE-SET,emby,Emby",
    "RULE-SET,tiktok,TikTok",
    "RULE-SET,disney,Disney",
    "RULE-SET,youtube,YouTube",
    "RULE-SET,spotify,Spotify",
    "RULE-SET,netflix,Netflix",
    "RULE-SET,google,Google",
    "RULE-SET,speedtest,Speedtest",
    "RULE-SET,category-media,国外媒体集合",

    // 10. 微软
    "RULE-SET,microsoft@cn,DIRECT",
    "RULE-SET,microsoft,Microsoft",

    // 11. 社交平台
    "RULE-SET,telegram,Telegram",
    "RULE-SET,twitter,Twitter",
    "RULE-SET,whatsapp,Whatsapp",
    "RULE-SET,instagram,Instagram",
    "RULE-SET,facebook,Facebook",
    "RULE-SET,media-!cn,国外社交集合",

    // 12. 游戏服务
    "RULE-SET,xbox,Xbox",
    "RULE-SET,steam@cn,DIRECT",
    "RULE-SET,steam,Steam",
    "RULE-SET,nintendo@cn,DIRECT",
    "RULE-SET,nintendo,Nintendo",
    "RULE-SET,playstation,PlayStation",

    // 13. 国内禁的网站 & 14. 国外网站
    "RULE-SET,gfw,国外网站",
    "RULE-SET,geolocation-!cn,国外网站",

    // 15. 国内直连
    "RULE-SET,cn,国内网站",

    // 16. IP 规则分流 (no-resolve) & 内网直连
    "RULE-SET,apple_ip,Apple,no-resolve",
    "RULE-SET,telegram_ip,Telegram,no-resolve",
    "RULE-SET,cloudflare_ip,Cloudflare,no-resolve",
    "RULE-SET,emby_ip,Emby,no-resolve",
    "RULE-SET,twitter_ip,Twitter,no-resolve",
    "RULE-SET,facebook_ip,Facebook,no-resolve",
    "RULE-SET,netflix_ip,Netflix,no-resolve",
    "RULE-SET,google_ip,Google,no-resolve",
    "RULE-SET,private_ip,DIRECT,no-resolve",

    // 17. 国内直连兜底
    "RULE-SET,cn_ip,国内网站,no-resolve",

    // 18. 最终兜底规则
    "MATCH,漏网之鱼",
  ];

  return config;
}
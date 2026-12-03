
module.exports = function showBanner() {
  console.clear();

  const cyan = "\x1b[38;5;51m";
  const blue = "\x1b[38;5;39m";
  const white = "\x1b[1;37m";
  const gray = "\x1b[38;5;245m";
  const green = "\x1b[38;5;82m";
  const reset = "\x1b[0m";

  console.log(`
${cyan}
███████╗ █████╗ ███╗   ██╗████████╗ █████╗ ███████╗
██╔════╝██╔══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔════╝
█████╗  ███████║██╔██╗ ██║   ██║   ███████║███████╗
██╔══╝  ██╔══██║██║╚██╗██║   ██║   ██╔══██║╚════██║
██║     ██║  ██║██║ ╚████║   ██║   ██║  ██║███████║
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚══════╝
${blue}
██████╗  █████╗ ██╗██╗
██╔══██╗██╔══██╗██║██║
██████╔╝███████║██║██║
██╔══██╗██╔══██║██║██║
██████╔╝██║  ██║██║███████╗
╚═════╝ ╚═╝  ╚═╝╚═╝╚══════╝
${reset}
${white}              N E W   G E N E R A T I O N
${cyan}          M U L T I   D E V I C E   E N G I N E
${gray}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${white}  PROJECT   ${cyan}: FANTASTIX BAIL
${white}  VERSION   ${cyan}: V1.0.0
${white}  DEVELOPER ${cyan}: YANZX
${white}  ENGINE    ${cyan}: FANTASTIX CORE
${gray}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${green}  [✓] SYSTEM INITIALIZED
  [✓] BAILEYS MODULE READY
  [✓] PROTOCOL ENGINE READY
${gray}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${cyan}             ✦ FANTASTIX TECHNOLOGY ✦
${reset}
`);
};

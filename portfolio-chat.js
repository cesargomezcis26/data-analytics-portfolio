if (window.botpress) {
  window.botpress.init({
    botId: "dec92e27-1b61-44d7-ba15-ed687c237508",
    clientId: "13c3fe65-e764-455a-b8af-fb489db5beb6",
    configuration: {
      botName: "Cesar's AI assistant",
      botDescription: "Ask about Cesar's projects, skills or education.",
      composerPlaceholder: "Ask about Cesar...",
      themeMode: "dark",
      color: "#82aaff",
      variant: "solid",
      fontFamily: "inter",
      additionalStylesheetUrl: new URL("portfolio-chat.css", document.baseURI).href,
      radius: 0.5,
      feedbackEnabled: false,
      soundEnabled: false
    }
  });
}

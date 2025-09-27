import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompts, setRecentPrompts] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index, nextWord) => {
    setTimeout(function () {
      setResultData((prev) => prev + nextWord);
    }, 50 * index);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  // Helper to add to history (avoids duplicates)
  const addToHistory = (p) => {
    if (!p || typeof p !== "string") return;
    setPrevPrompts((prev) => (prev.includes(p) ? prev : [...prev, p]));
  };

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);

    let response;

    if (prompt !== undefined) {
      // <-- Fixed: add prompt to history when prompt param is provided
      addToHistory(prompt);
      setRecentPrompts(prompt);
      response = await runChat(prompt);
    } else {
      addToHistory(input);
      setRecentPrompts(input);
      response = await runChat(input);
    }

    // the rest unchanged
    let resultArray = response.split("**");
    let newArray = "";
    for (let i = 0; i < resultArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        newArray += resultArray[i];
      } else {
        newArray += "<b>" + resultArray[i] + "</b>";
      }
    }
    let newArray2 = newArray.split("*").join("</br>");

    let newArrayResponse = newArray2.split(" ");
    for (let i = 0; i < newArrayResponse.length; i++) {
      const nextWord = newArrayResponse[i];
      delayPara(i, nextWord + " ");
    }
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompts,
    recentPrompts,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
  };

  return <Context.Provider value={contextValue}>{props.children}</Context.Provider>;
};

export default ContextProvider;


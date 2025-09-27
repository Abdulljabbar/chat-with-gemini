import React from 'react'
import { URL } from '../Constant/constant'
const runChat = async (prompt) => {
  const payload = {
    contents: [
      {
        parts: [
          { text: prompt || "Explain how AI works in a few words" }
        ]
      }
    ]
  }

  try {
    let response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })

    let data = await response.json()
    const result = data.candidates[0].content.parts[0].text;
    return result
  } catch (error) {
    return null
  }
}

export default runChat

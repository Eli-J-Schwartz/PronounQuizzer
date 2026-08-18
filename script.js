pronoun_list = {
  "Heidi": "She/Her",
  "Eric": "He/Him",
  "Noah": "He/Him",
  "Gideon": "They/Them",
  "Teddy": "He/Him",
  "Will": "He/Him",
  "Ashely": "She/Her",
  "Lily": "She/Her"
}

const game_container = document.getElementById("game_container")

var current_prompt_order = []
var current_response_order = []
var current_index = 0
var total_correct = 0

function initialize_order() {
  current_prompt_order = Object.keys(pronoun_list)
  shuffle_index = current_prompt_order.length
  while (shuffle_index > 0) {
    swap_index = Math.floor(Math.random() * shuffle_index)
    shuffle_index--
    temp = current_prompt_order[swap_index]
    current_prompt_order[swap_index] = current_prompt_order[shuffle_index]
    current_prompt_order[shuffle_index] = temp
    current_response_order[shuffle_index] = pronoun_list[temp]
  }
  current_index = 0
  total_correct = 0
}

function start_screen() {
  welcome_text = document.createElement("div")
  welcome_text.id = "welcome_text"
  welcome_text.className = "text center_everything"
  welcome_text.innerText = "Welcome to Pronoun Quizzer!"
  
  start_button = document.createElement("button")
  start_button.id = "start_button"
  start_button.className = "text center_everything"
  start_button.innerText = "Press to Start"
  start_button.onclick = function () { ask_question() }
  
  game_container.replaceChildren(welcome_text, start_button)
  
  initialize_order()
}

function ask_question() {
  person_name = current_prompt_order[current_index]
  
  prompt_text = document.createElement("button")
  prompt_text.id = "prompt_text"
  prompt_text.className = "text center_everything"
  prompt_text.innerText = person_name
 
  he_him_answer_button = document.createElement("button")
  he_him_answer_button.id = "he_him_answer_button"
  he_him_answer_button.className = "text center_everything"
  he_him_answer_button.innerText = "He/Him"
  he_him_answer_button.onclick = function () { respond("He/Him") }
  
  she_her_answer_button = document.createElement("button")
  she_her_answer_button.id = "she_her_answer_button"
  she_her_answer_button.className = "text center_everything"
  she_her_answer_button.innerText = "She/Her"
  she_her_answer_button.onclick = function () { respond("She/Her") }
  
  they_them_answer_button = document.createElement("button")
  they_them_answer_button.id = "they_them_answer_button"
  they_them_answer_button.className = "text center_everything"
  they_them_answer_button.innerText = "They/Them"
  they_them_answer_button.onclick = function () { respond("They/Them") }
  
  other_answer_button = document.createElement("button")
  other_answer_button.id = "other_answer_button"
  other_answer_button.className = "text center_everything"
  other_answer_button.innerText = "Other"
  other_answer_button.onclick = function () { respond("Other") }

  game_container.replaceChildren(prompt_text, he_him_answer_button, she_her_answer_button, they_them_answer_button, other_answer_button)
}

function respond(answer) {
  result_text = document.createElement("div")
  result_text.className = "text center_everything"
  if (current_response_order[current_index] == answer) {
    result_text.id = "correct_text"
    result_text.innerText = "Correct!"
    total_correct++
  } else {
    result_text.id = "incorrect_text"
    result_text.innerText = "Incorrect"
  }

  current_index++
  
  next_button = document.createElement("button")
  next_button.id = "next_button"
  next_button.className = "text center_everything"
  if (current_index >= current_prompt_order.length) {
    next_button.innerText = "Finish"
    next_button.onclick = function () { finish_screen() }
  } else {
    next_button.innerText = "Next Question"
    next_button.onclick = function () { ask_question() }
  }
  
  game_container.replaceChildren(result_text, next_button)
}

function finish_screen() {
  finish_text = document.createElement("div")
  finish_text.className = "text center_everything"
  finish_text.id = "finish_text"
  finish_text.innerText = "You got " + total_correct + "/" + current_index + " correct!"
  
  restart_button = document.createElement("button")
  restart_button.id = "restart_button"
  restart_button.className = "text center_everything"
  restart_button.innerText = "Go Again"
  restart_button.onclick = function () { ask_question() }
  
  game_container.replaceChildren(finish_text, restart_button)
  
  initialize_order()
}

start_screen()

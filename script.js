if (localStorage.getItem("friend_list") != null) {
  friend_list = JSON.parse(localStorage.getItem("friend_list"))
} else {
  friend_list = [
    {
      name: "Heidi",
      pronouns: "She/Her"
    },
    {
      name: "Eric",
      pronouns: "He/Him"
    },
    {
      name: "Noah",
      pronouns: "He/Him"
    },
    {
      name: "Gideon",
      pronouns: "They/Them"
    },
    {
      name: "Teddy",
      pronouns: "He/Him"
    },
    {
      name: "Will",
      pronouns: "He/Him"
    },
    {
      name: "Ashley",
      pronouns: "She/Her"
    },
    {
      name: "Lily",
      pronouns: "She/Her"
    }
  ]
}

const game_container = document.getElementById("game_container")

var current_prompt_order = []
var current_response_order = []
var current_index = 0
var total_correct = 0

function initialize_order() {
  current_prompt_order = friend_list.map((friend) => friend.name)
  current_response_order = friend_list.map((friend) => friend.pronouns)
  shuffle_index = current_prompt_order.length
  while (shuffle_index > 0) {
    swap_index = Math.floor(Math.random() * shuffle_index)
    shuffle_index--
    
    temp = current_prompt_order[swap_index]
    current_prompt_order[swap_index] = current_prompt_order[shuffle_index]
    current_prompt_order[shuffle_index] = temp
    
    temp = current_response_order[swap_index]
    current_response_order[swap_index] = current_response_order[shuffle_index]
    current_response_order[shuffle_index] = temp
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

  customization_button = document.createElement("button")
  customization_button.id = "customization_button"
  customization_button.className = "text center_everything"
  customization_button.innerText = "Customize Friendlist"
  customization_button.onclick = function () { customization_screen() }
  
  game_container.replaceChildren(welcome_text, start_button, customization_button)
  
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
  
  customization_button = document.createElement("button")
  customization_button.id = "customization_button"
  customization_button.className = "text center_everything"
  customization_button.innerText = "Customize Friendlist"
  customization_button.onclick = function () { customization_screen() }
  
  game_container.replaceChildren(finish_text, restart_button, customization_button)
  
  initialize_order()
}

function customization_screen() {
  customization_text = document.createElement("div")
  customization_text.className = "text center_everything"
  customization_text.id = "customization_text"
  customization_text.innerText = "Customize your friendlist."

  customization_friend_list = document.createElement("div")
  customization_friend_list.className = "center_everything"
  customization_friend_list.id = "friend_list"

  for (let i = 0; i < friend_list.length; i++) {
    friend_name = document.createElement("input")
    friend_name.className = "text friend_name"
    friend_name.id = "friend_name_" + i
    friend_name.value = friend_list[i].name

    customization_friend_list.appendChild(friend_name)
    
    friend_pronouns = document.createElement("select")
    friend_pronouns.className = "text"
    switch (friend_list[i].pronouns) {
      case "He/Him":
        friend_pronouns.className = "text friend_pronouns friend_pronouns_he_him"
        break;
      case "She/Her":
        friend_pronouns.className = "text friend_pronouns friend_pronouns_she_her"
        break;
      case "They/Them":
        friend_pronouns.className = "text friend_pronouns friend_pronouns_they_them"
        break;
      case "Other":
        friend_pronouns.className = "text friend_pronouns friend_pronouns_other"
        break;
    }
    friend_pronouns.id = "friend_pronouns_" + i

    for (let pronoun_set of ["He/Him", "She/Her", "They/Them", "Other"]) {
      option = document.createElement("option")
      option.innerText = pronoun_set
      option.value = pronoun_set

      if (friend_list[i].pronouns == pronoun_set) {
        option.selected = true
      }
      
      friend_pronouns.appendChild(option)
    }
    
    customization_friend_list.appendChild(friend_pronouns)
  }
  
  finish_button = document.createElement("div")
  finish_button.className = "text center_everything"
  finish_button.id = "finish_button"
  finish_button.innerText = "Finish customization."
  finish_button.onclick = function () {
    for (let i = 0; i < friend_list.length; i++) {
      friend_list[i].name = document.getElementById("friend_name_" + i).value
      pronoun_selector = document.getElementById("friend_pronouns_" + i)
      friend_list[i].pronouns = pronoun_selector.options[pronoun_selector.selectedIndex].value
    }
    localStorage.setItem("friend_list", JSON.stringify(friend_list))
    start_screen()
  }

  game_container.replaceChildren(customization_text, customization_friend_list, finish_button)
}

start_screen()

import { createButton, createIconButton, startNewGame } from "./frontend/utils.js";
import * as globals from "./globals.js";


function loadContent() {
    return new Promise((resolve) => {
        // revalidate with the server so an edited About text shows up at once
        fetch('/blog/preferans/about.html', { cache: 'no-cache' })
            .then(response => {return response.text()})
            .then(data => {resolve(data)})
    });
}

// same size as the icons that createIconButton makes
const ICON_STYLE = "style='font-size: calc(1.3*var(--button-font-size))'"
const ABOUT_ICON = `<i class='bx bx-help-circle' aria-hidden='true' ${ICON_STYLE}></i>`
const CLOSE_ICON = `<i class='bx bx-x' aria-hidden='true' ${ICON_STYLE}></i>`

// The tab under the site header: start the game over, new game, and About.
// The play phase wires the start-over button; it stays disabled outside a game.
export function createAbout() {
    return new Promise(async (resolve) => {
        const containerElement = document.getElementById('about-container');
        const toolsElement = document.createElement('div')
        toolsElement.classList.add('about-tools')
        const restartButton = createIconButton('bx-revision', 'Start the game over')
        restartButton.id = 'button-restart'
        restartButton.setBlock(true)
        const newGameButton = createIconButton('bx-plus', 'New game')
        newGameButton.id = 'button-new-game'
        newGameButton.clickLogic = () => {
            startNewGame()
            return Promise.resolve()
        }
        const gameButtons = [restartButton, newGameButton]
        const contentElement = document.createElement('div')
        const buttonText = document.createElement('span')
        contentElement.classList.add('about-content')
        const creditElement = document.createElement('div')
        creditElement.innerHTML = '<div class="credit">Developed and designed by Artem Vysogorets, 2024.</div>'
        const aboutButton = createButton()
        aboutButton.classList.add('about-button')
        aboutButton.title = 'About PreferAnswer'
        aboutButton.setAttribute('aria-label', 'About PreferAnswer')
        aboutButton.appendChild(buttonText)
        const fadeDuration = (1000*globals.CSS_VARIABLES["transition-time"] + 300) / 2;
        buttonText.style.transition = `opacity ${fadeDuration}ms ease`;
        buttonText.innerHTML = ABOUT_ICON
        contentElement.innerHTML = await (async () => loadContent())()
        contentElement.appendChild(creditElement)
        aboutButton.clickLogic = () => {
            return new Promise((resolve) => {
                const main = document.getElementById('main');
                const mainRect = main.getBoundingClientRect()
                contentElement.style.display = 'flex'
                if (contentElement.classList.contains('open')) {
                    contentElement.classList.toggle('open')
                    buttonText.style.opacity = 0;
                    setTimeout(() => {
                        buttonText.innerHTML = ABOUT_ICON
                        aboutButton.title = 'About PreferAnswer'
                        for (const button of gameButtons) {
                            button.style.display = ''
                        }
                        buttonText.style.opacity = 1;
                    }, fadeDuration)
                    setTimeout(() => {
                        main.classList.toggle('blurred')
                        containerElement.style.backgroundColor = 'transparent'
                        setTimeout(() => {
                            contentElement.style.display = 'none'
                            main.style.position = 'relative'
                            main.style.top = ''
                            resolve()
                        }, 1000*globals.CSS_VARIABLES["transition-time"])
                    }, 300)
                }
                else {
                    buttonText.style.opacity = 0;
                    for (const button of gameButtons) {
                        button.style.display = 'none'
                    }
                    setTimeout(() => {
                        buttonText.innerHTML = CLOSE_ICON
                        aboutButton.title = 'Close'
                        buttonText.style.opacity = 1;
                    }, fadeDuration)
                    main.classList.toggle('blurred')
                    main.style.position = 'fixed'
                    main.style.top = `${mainRect.top}px`
                    containerElement.style.backgroundColor = 'rgba(220, 220, 220, 0.6)'
                    setTimeout(() => {
                        contentElement.classList.add('open')
                        setTimeout(() => {
                            resolve()
                        }, 1000*globals.CSS_VARIABLES["transition-time"])
                    }, 300)
                };
            });
        }
        toolsElement.appendChild(restartButton)
        toolsElement.appendChild(newGameButton)
        toolsElement.appendChild(aboutButton)
        containerElement.appendChild(toolsElement)
        containerElement.appendChild(contentElement)
        resolve()
    })
}

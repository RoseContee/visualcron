import { ITheme } from '../store/settings-reducer';

export class ThemeProvider {
  private static readonly DarkBlueTheme = `
::-webkit-scrollbar-thumb {
  background: #59687a;
}
::-webkit-scrollbar-thumb:hover {
  background: #2c445d;
  border: 1px solid #777777;
}
::-webkit-scrollbar-track {
  background: #1c3146;
}
::-webkit-scrollbar-button:single-button {
  background-color: #071d34;
  border-style: solid;
}
::-webkit-scrollbar-button:single-button:vertical:decrement {
  border-color: transparent transparent #c4c4c4 transparent;
}
::-webkit-scrollbar-button:single-button:vertical:decrement:hover {
  border-color: #2c445d #2c445d #c4c4c4 #2c445d;
}
::-webkit-scrollbar-button:single-button:vertical:increment {
  border-color: #c4c4c4 transparent transparent transparent;
}
::-webkit-scrollbar-button:vertical:single-button:increment:hover {
  border-color: #c4c4c4 #2c445d #2c445d #2c445d;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement {
  border-color: transparent #c4c4c4 transparent transparent;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement:hover {
  border-color: #2c445d #c4c4c4 #2c445d #2c445d;
}
::-webkit-scrollbar-button:single-button:horizontal:increment {
  border-color: transparent transparent transparent #c4c4c4;
}
::-webkit-scrollbar-button:horizontal:single-button:increment:hover {
  border-color: #2c445d #2c445d #2c445d #c4c4c4;
}
`;
  private static readonly DarkGreyTheme = `
::-webkit-scrollbar-thumb {
  background: #434343;
}
::-webkit-scrollbar-thumb:hover {
  background: #434343;
}
::-webkit-scrollbar-track {
  background: #303030;
}
::-webkit-scrollbar-button:single-button {
  background-color: #434343;
  border-style: solid;
}
::-webkit-scrollbar-button:single-button:vertical:decrement {
  border-color: transparent transparent #c4c4c4 transparent;
}
::-webkit-scrollbar-button:single-button:vertical:decrement:hover {
  border-color: transparent transparent #c4c4c4 transparent;
}
::-webkit-scrollbar-button:single-button:vertical:increment {
  border-color: #c4c4c4 transparent transparent transparent;
}
::-webkit-scrollbar-button:vertical:single-button:increment:hover {
  border-color: #c4c4c4 transparent transparent transparent;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement {
  border-color: transparent #c4c4c4 transparent transparent;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement:hover {
  border-color: transparent #c4c4c4 transparent transparent;
}
::-webkit-scrollbar-button:single-button:horizontal:increment {
  border-color: transparent transparent transparent #c4c4c4;
}
::-webkit-scrollbar-button:horizontal:single-button:increment:hover {
  border-color: transparent transparent transparent #c4c4c4;
}
`;
  private static readonly LightGreyTheme = `
::-webkit-scrollbar-thumb:vertical {
  background-image: linear-gradient(to right, #f2f2f2, #cfcfcf);
  border: 1px solid #707070;
}
::-webkit-scrollbar-thumb:vertical:hover {
  background-image: linear-gradient(to right, #fcf4d0, #f1d13f);
}
::-webkit-scrollbar-thumb:horizontal {
  background-image: linear-gradient(to top, #f2f2f2, #cfcfcf);
  border: 1px solid #707070;
}
::-webkit-scrollbar-thumb:horizontal:hover {
  background-image: linear-gradient(to top, #fcf4d0, #f1d13f);
}
::-webkit-scrollbar-track {
  background: #f0f0f0;
}
::-webkit-scrollbar-button:single-button {
  background-color: #ffffff;
  border-style: solid;
}
::-webkit-scrollbar-button:single-button:vertical:decrement {
  border-color: transparent transparent #000000 transparent;
}
::-webkit-scrollbar-button:single-button:vertical:decrement:hover {
  border-color: #f1d13e #f1d13e #000000 #f1d13e;
}
::-webkit-scrollbar-button:single-button:vertical:increment {
  border-color: #000000 transparent transparent transparent;
}
::-webkit-scrollbar-button:vertical:single-button:increment:hover {
  border-color: #000000 #f1d13e #f1d13e #f1d13e;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement {
  border-color: transparent #000000 transparent transparent;
}
::-webkit-scrollbar-button:single-button:horizontal:decrement:hover {
  border-color: #f1d13e #000000 #f1d13e #f1d13e;
}
::-webkit-scrollbar-button:single-button:horizontal:increment {
  border-color: transparent transparent transparent #000000;
}
::-webkit-scrollbar-button:horizontal:single-button:increment:hover {
  border-color: #f1d13e #f1d13e #f1d13e #000000;
}
`;

  private static readonly themeMap = new Map<ITheme, string>([
    ['darkblue', this.DarkBlueTheme],
    ['darkgrey', this.DarkGreyTheme],
    ['lightgrey', this.LightGreyTheme],
  ]);

  public static ResetTheme(theme: ITheme) {
    let themeStyle = document.querySelector('#theme');
    if (!themeStyle) {
      themeStyle = document.createElement('style');
      themeStyle.id = 'theme';
      document.head.appendChild(themeStyle);
    }
    themeStyle.innerHTML = this.themeMap.get(theme) ?? this.DarkBlueTheme;
    const body = document.body;
    body.classList.remove('darkblue', 'darkgrey', 'lightgrey');
    body.classList.add(theme);
  }
}

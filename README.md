<div align="center">

![Smart Office — Electronics and Computer Architecture](assets/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Open_dashboard-101e3b?style=for-the-badge&logo=vercel)](https://smart-office-amjad.vercel.app)
[![Tinkercad](https://img.shields.io/badge/Tinkercad-ec672c?style=for-the-badge)](#circuits)
![Logic gates](https://img.shields.io/badge/74HC-Logic_gates-087f75?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-3945c9?style=for-the-badge&logo=javascript)

**Explore five office circuits and all 48 input combinations in your browser.**

[Dashboard](https://smart-office-amjad.vercel.app) · [Circuits](#circuits) · [Prototype](#prototype) · [Project files](#project-files)

</div>

## How it works

The physical model uses push buttons, logic chips and LEDs. The [interactive dashboard](https://smart-office-amjad.vercel.app) simulates the truth tables from the project presentation. Select a system and flip a switch to see the output and the matching row.

[![Dashboard showing the air conditioning circuit with all three inputs enabled](assets/dashboard.png)](https://smart-office-amjad.vercel.app)

## Circuits

| Original truth table | When the output turns on |
| --- | --- |
| [Air conditioning](assets/9.png) | The manual switch and both control switches are on. |
| [Security alarm](assets/10.png) | The lock or CCTV is off, or the fire detector is active. |
| [Garden sprinkler](assets/11.png) | The emergency switch is on, the time input is high, or the weather input is low. |
| [Street lights](assets/12.png) | The schedule is active and either the gate is open or a pedestrian is present. |
| [Parking gate](assets/13.png) | The time window is active and either the manual switch is on or a permit holder has a space available. |

The dashboard labels the garden time and weather inputs as **Night** and **Fair weather**. The original table specifies their binary values only.

**Tinkercad**  [Circuit 1](https://www.tinkercad.com/things/2tvueQ5r5Wa-smooth-migelo?sharecode=UI4DiRmRrc8G2J4mHyJaddwimDS0sUn1eZaElHtX9BA) · [Circuit 2](https://www.tinkercad.com/things/3VI9A0Zt2Ia-funky-lappi?sharecode=tzxwH-TtvvTCtBBfdwXlCmIWfXNWQRhdr6IoL59mM5g) · [Circuit 3](https://www.tinkercad.com/things/iNrtUfUVUp2-mighty-fyyran?sharecode=PmxV1kbJX4TzhE7OdqnVaC_UWwLAEfoUWB2tkAOlVrE) · [Circuit 4](https://www.tinkercad.com/things/8hlst4iwupZ-shiny-jofo-kieran?sharecode=oEmCAY3-Im-_fewQ7fE3TIruOmxqOuXMqh6C9kZF0oE) · [Circuit 5](https://www.tinkercad.com/things/ddIdaq0jLHT-frantic-elzing-jaiks?sharecode=lqIKH0ry9ADZOUoip_hfNqOGrFQLGW53ThFSc_BZs8Y)

## Prototype

| Office model | Street lights and parking |
| --- | --- |
| ![Office model](Images/WhatsApp%20Image%202025-06-19%20at%2011.50.02_08c516ad.jpg) | ![Street lights and parking](Images/WhatsApp%20Image%202025-06-19%20at%2011.50.02_d95d2446.jpg) |

## Project files

[Presentation](Smart%20Office%20-%20Electronics%20and%20Computer%20Architecture/Smart%20Office%20Presentation.pptx) · [Report template](Smart%20Office%20-%20Electronics%20and%20Computer%20Architecture/Smart%20Office%20Report.docx) · [Demonstration video](Smart%20Office%20-%20Electronics%20and%20Computer%20Architecture/Files/Demonstration.mp4)

To run locally, open `index.html` in a browser. No installation is required.

## License

You may use and modify this project freely for learning or teaching.

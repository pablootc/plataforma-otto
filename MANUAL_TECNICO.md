# Manual Técnico: Sistema OTTO DIY (Innova UTEM)

Este manual detalla la configuración electrónica y lógica del robot educativo OTTO, basado en el microcontrolador Arduino Nano.

## 🛠️ Componentes del Sistema

1.  **Cerebro**: Arduino Nano (ATmega328P).
2.  **Visión**: Sensor Ultrasonido HC-SR04.
3.  **Locomoción**: 4 Servomotores SG90 (Micro servos).
4.  **Audio**: Buzzer Pasivo (Zumbador).
5.  **Energía**: Pack de Pilas AA + Interruptor de Encendido.

---

## 🔌 Diagrama de Conexiones (Pinout)

Para garantizar la compatibilidad con los scripts de **Innova UTEM**, utiliza la siguiente configuración de pines:

| Componente | Pin Arduino | Tipo de Señal |
| :--- | :--- | :--- |
| **Servo Pierna Derecha** | **Pin 2** | Digital (PWM) |
| **Servo Pierna Izquierda** | **Pin 3** | Digital (PWM) |
| **Servo Pie Derecho** | **Pin 4** | Digital (PWM) |
| **Servo Pie Izquierdo** | **Pin 5** | Digital (PWM) |
| **Buzzer (Sonido)** | **Pin 13** | Digital |
| **Ultrasonido (TRIG)** | **Pin 10** | Digital |
| **Ultrasonido (ECHO)** | **Pin 9** | Digital |

> [!IMPORTANT]
> Los cables de los servomotores deben conectarse con el cable café/negro hacia la parte exterior del shield (GND).

---

## ⚡ Alimentación Energética

- **Voltaje de Operación**: 5V - 6V DC.
- **Forma de Conexión**: Conectar el cable rojo (Positivo) al pin **Vin** del Arduino y el cable negro (Negativo) al pin **GND**.
- Se recomienda el uso de pilas recargables para mayor autonomía y sostenibilidad.

---

## 📝 Notas de Seguridad
1.  No fuerces los servomotores con la mano.
2.  Verifica la polaridad (+/-) antes de encender el interruptor.
3.  Desconecta la batería antes de conectar el cable USB al computador.

---
*Documentación generada para el Laboratorio de Robótica Educativa de la Municipalidad.*

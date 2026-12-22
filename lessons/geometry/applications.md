---
title: What algebraic geometry is used for
blurb: From secure messages to robot arms, with the lesson behind each use.
---
Most of this subject was built out of curiosity. Much of it turned out to be useful, sometimes a century later. Each use below names the lesson that explains it.

## Try one: how does a robot reach a point?

A robot arm with two rods has to put its hand on a target. The elbow must lie on a circle around the shoulder, and also on a circle around the target. So the robot has to solve a pair of polynomial equations. Two circles meet in at most two ordinary points (lesson 8), so there are two ways to do it.

::: demo arm
Drag the target. Watch the two solutions merge, then disappear.
:::

When the two solutions merge, the arm is fully stretched. Engineers call that a *singular* position, and it is one in the sense of lesson 14. A factory robot with six joints can have up to 16 solutions, and its software has to choose one.

## Keeping secrets

- **Secure websites and messages.** Adding points on an elliptic curve is easy, and undoing it seems hopeless (lesson 18). Hasse's theorem shows how many points there are to use (lesson 21).
- **The limits of that safety.** A large quantum computer could undo the addition. That is why new methods, based on other mathematics, are being introduced.

## Repairing damaged data

- **QR codes, discs and space probes.** The data are turned into values of a polynomial. Two different polynomials of low degree agree in only a few places (lesson 2), so damaged values can be spotted and put right.
- **Better codes from curves.** Riemann–Roch (lesson 19) builds codes from curves with many points on a clock. In 1982 they beat a limit that many experts thought could not be passed.

## Seeing and drawing

- **3D models from photographs.** Two pictures of the same scene give polynomial equations for where the cameras stood. With five matched points there are up to 10 solutions (lesson 8). All of it takes place in the projective plane (lesson 6).
- **Fonts, films and car bodies.** Their outlines are made of rational curves, because those can be drawn with a dial (lesson 16).
- **Satellite navigation.** Each satellite gives one equation. Finding yourself means finding the place where all the shapes meet (lesson 3).

## Science

- **Evolution.** The patterns that a family tree allows in DNA data form a variety. Its equations help to test which tree fits (lesson 11).
- **Physics.** String theory describes hidden dimensions by Calabi–Yau shapes, and the counting of curves came back from there (lessons 30 and 34).
- **Planning.** Max-and-plus arithmetic describes timetables, where a train waits for the *latest* connection (lesson 31).

## The use inside mathematics

The largest use may be in number theory. Fermat's Last Theorem was about whole numbers and nothing else. The proof went through elliptic curves, schemes and modular forms (lessons 18, 23 and 35).

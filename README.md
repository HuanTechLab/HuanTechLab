# HuanXLab

**Technical Artist · CG Pipelines · Real-Time Rendering**

I build tools that keep layered shots in sync from Blender to compositing. I also study dynamic Gaussian splats and stylized lighting in Unreal Engine.

[**Explore in Three.js ↗**](https://huantechlab.github.io/HuanTechLab/) · [ShotPilot case study](https://huantechlab.github.io/HuanTechLab/#mapping) · [Test results](https://huantechlab.github.io/HuanTechLab/#evidence) · [中文简介](#中文简介)

[![ShotPilot SP010 timing diagram. At 60 to 24 fps, output frames 1, 2, 3, 4, 5 map to source frames 1, 3, 6, 8, 11 for all three layers.](https://raw.githubusercontent.com/HuanTechLab/HuanTechLab/refs/heads/main/assets/shotpilot.svg)](https://huantechlab.github.io/HuanTechLab/)

## ShotPilot · Blender pipeline

A moving character can slip against the background if each layer picks its own frames. ShotPilot gives clouds, architecture and a 4DGS character one timing table. In the [interactive study](https://huantechlab.github.io/HuanTechLab/), drag to output frame **03** and the readout shows the shared source frame **006**.

**Method** · Python maps 120 source frames to 48 output frames with a shared manifest for all three layers. Blender renders the layers independently; validation checks the frame map and expected output. A later cloud test also checks missing, corrupt and deliberately substituted images.

| Verified test | Scope | Result |
| --- | --- | --- |
| Windows smoke test · Dec 22, 2026 | Blender 5.1.1, synthetic layers, first 3 samples | 9 EXRs |
| Linux cloud CI · Dec 25, 2026 | Clean CPU environment, Blender 5.1.1, full synthetic sequence | 10 tests, 48 mapped frames, 144 EXRs; 48-frame preview; 3 injected faults rejected |
| Codex environment · Dec 25, 2026 | Published environment smoke test | 6/6 tests, 9/9 EXRs |

These are synthetic validation results, not production 4DGS footage or verified After Effects / render-farm integration. The development source remains private.

**Next** · Validate real-shot inputs, After Effects assembly and render-farm returns.

[Explore the interactive study](https://huantechlab.github.io/HuanTechLab/) · [Technical method & test results](https://huantechlab.github.io/HuanTechLab/#evidence)

## Rendering studies

### 3D / 4D Gaussian Splatting

How much detail survives a tighter frame budget? I’m exploring scene conversion and real-time playback. The next comparison will pair a fixed camera path with frame times and close-up crops.

### Unreal Engine · Stylized shading

How do outlines hold up when a light moves across a face? I’m experimenting with Substrate, MatCap and outline passes. My next study will isolate each pass under the same moving light.

## Tools I use

- **Procedural scenes** · Houdini, Blender
- **Rendering** · Unreal Engine, Unity, shaders
- **Pipeline checks** · Python, EXR / AOV inspection, frame mapping

## 中文简介

[打开 Three.js 互动演示 ↗](https://huantechlab.github.io/HuanTechLab/) · 拖动时间轴，查看每一帧对应的源帧。

我是 HuanXLab，主要做技术美术和实时渲染。开发 ShotPilot 时，我关注的一个问题是，当镜头从 60 fps 转为 24 fps，云层、建筑和角色怎样才能始终对齐？我让三个图层共用一张帧表，再逐帧检查渲染输出。

我也在研究动态高斯泼溅和虚幻引擎风格化渲染。下一步想用相同机位的画面对比，展示性能预算和光照变化对成片的影响。

[查看 ShotPilot 技术说明与验收结果](https://huantechlab.github.io/HuanTechLab/#cn-evidence) · [All repositories](https://github.com/HuanTechLab?tab=repositories)

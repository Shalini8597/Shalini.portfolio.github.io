export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function scheduleAfterDraw(
  glContext: WebGLRenderingContext | WebGL2RenderingContext,
  callback: () => void,
  registerTimer: (id: number) => void,
  isCancelled: () => boolean
): void {
  if (isCancelled()) return;

  const isWebGL2 =
    typeof WebGL2RenderingContext !== 'undefined' &&
    glContext instanceof WebGL2RenderingContext;

  if (!isWebGL2) {
    const id = window.setTimeout(() => {
      if (!isCancelled()) callback();
    }, 80);
    registerTimer(id);
    return;
  }

  const sync = glContext.fenceSync(glContext.SYNC_GPU_COMMANDS_COMPLETE, 0);
  glContext.flush();

  const poll = () => {
    if (isCancelled()) {
      if (sync) glContext.deleteSync(sync);
      return;
    }
    const status = sync ? glContext.getSyncParameter(sync, glContext.SYNC_STATUS) : glContext.SIGNALED;
    if (status === glContext.UNSIGNALED) {
      const id = window.setTimeout(poll, 5);
      registerTimer(id);
    } else {
      if (sync) glContext.deleteSync(sync);
      const id = window.setTimeout(() => {
        if (!isCancelled()) callback();
      }, 80);
      registerTimer(id);
    }
  };

  const id = window.setTimeout(poll, 5);
  registerTimer(id);
}

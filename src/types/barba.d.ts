declare module '@barba/core' {
  export interface BarbaTransitionData {
    current: {
      container: HTMLElement;
      namespace?: string;
      url?: { href: string; path: string };
    };
    next: {
      container: HTMLElement;
      namespace?: string;
      url?: { href: string; path: string };
    };
    trigger?: HTMLElement | string;
  }

  export interface BarbaTransition {
    name?: string;
    once?: (data: BarbaTransitionData) => void | PromiseLike<unknown> | unknown;
    leave?: (data: BarbaTransitionData) => void | PromiseLike<unknown> | unknown;
    enter?: (data: BarbaTransitionData) => void | PromiseLike<unknown> | unknown;
    beforeLeave?: (data: BarbaTransitionData) => void;
    afterEnter?: (data: BarbaTransitionData) => void;
  }

  export interface BarbaPreventParams {
    el: HTMLElement;
    event: Event;
    href: string;
  }

  export interface BarbaInitOptions {
    prevent?: (params: BarbaPreventParams) => boolean;
    transitions?: BarbaTransition[];
    debug?: boolean;
  }

  const barba: {
    init: (options?: BarbaInitOptions) => void;
    go: (href: string) => Promise<void>;
    destroy: () => void;
  };

  export default barba;
}

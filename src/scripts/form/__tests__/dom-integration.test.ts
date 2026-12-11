// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Catalogs } from '../../../lib/api/types/catalog';
import { FormController } from '../application/form-controller';
import { buildDiagnosisIndex } from '../domain/diagnosis';
import { renderCatalogs } from '../presentation/catalog-renderer';
import { resolveDom } from '../presentation/dom';
import { bindFormEvents } from '../presentation/events';
import { createFormView } from '../presentation/form-view';

const catalogs: Catalogs = {
  'consultation-types': [{ id: 1, name: 'Tratamiento' }, { id: 5, name: 'No efectivo' }],
  cie10: [{ id: 10, name: 'K02 Caries' }],
  priority: [{ id: 1, name: 'Prioridad A' }],
  'risk-management': [{ id: 1, name: 'Riesgo A' }],
  'dental-operation': [{ id: 1, name: 'Resina' }],
  'promotion-prevention': [],
  'oral-surgery': [],
  'completed-endodontics': [],
  referral: [{ id: 1, name: 'Remisión', control: 'toggle' }],
  procedures: [{ id: 4, name: 'Ambientación', control: 'toggle' }],
};

const HTML = `
  <form id="record-form">
    <select id="tipo"><option value="">--</option></select>
    <input id="cc" /><input id="nombre" />
    <fieldset id="datos"><input id="dx" list="cie" /><datalist id="cie"></datalist>
      <fieldset id="priority-section"><div id="priority-options"></div><div id="risk-options"></div></fieldset>
    </fieldset>
    <input id="ctrl" type="checkbox" />
    <p id="lockmsg"></p><div id="business-rules"></div><div id="cats"></div>
    <output id="res"></output><p id="msg"></p>
    <button id="limpiar" type="button"></button><button type="submit">Guardar</button>
  </form>`;

let controller: FormController;
const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

beforeEach(() => {
  document.body.innerHTML = HTML;
  const dom = resolveDom();
  renderCatalogs(dom, catalogs);
  controller = new FormController(createFormView(dom), buildDiagnosisIndex(catalogs.cie10), vi.fn());
  bindFormEvents(dom, controller);
  controller.start();
});

const choose = (typeId: string) => {
  const select = $<HTMLSelectElement>('#tipo');
  select.value = typeId;
  select.dispatchEvent(new Event('change', { bubbles: true }));
};

describe('integración DOM', () => {
  it('ids de chips únicos entre prioridad y riesgo', () => {
    const ids = [...document.querySelectorAll('input[type=checkbox]')].map((i) => i.id).filter(Boolean);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('sin tipo efectivo todo está bloqueado; con tipo efectivo se habilita', () => {
    expect($<HTMLButtonElement>('[data-action="increase"]').disabled).toBe(true);
    choose('1');
    expect($<HTMLButtonElement>('[data-action="increase"]').disabled).toBe(false);
  });

  it('el botón + suma y actualiza el resumen', () => {
    choose('1');
    $('[data-action="increase"]').click();
    expect($('#res').textContent).toContain('Resina (1)');
  });

  it('ambientación limpia prioridad/riesgo/dx (bug de NodeList vacía corregido)', () => {
    choose('1');
    document.querySelectorAll<HTMLInputElement>('input[name="atencionPrioritaria"]')[0]!.checked = true;
    $<HTMLInputElement>('#dx').value = 'K02 Caries';
    $('[data-action="increase"]').click();

    const ambientation = $<HTMLInputElement>('#procedures-4');
    ambientation.checked = true;
    ambientation.dispatchEvent(new Event('change', { bubbles: true }));

    expect(document.querySelectorAll('input[name="atencionPrioritaria"]:checked').length).toBe(0);
    expect($<HTMLInputElement>('#dx').value).toBe('');
    expect($('#res').textContent).not.toContain('Resina');
    expect($('#business-rules').textContent).toContain('remisión');
  });

  it('cambiar un toggle ya no lanza (stub "not implemented" eliminado)', () => {
    choose('1');
    const referral = $<HTMLInputElement>('#referral-1');
    referral.checked = true;
    expect(() => referral.dispatchEvent(new Event('change', { bubbles: true }))).not.toThrow();
  });

  it('cambiar a un tipo no efectivo reinicia actividades', () => {
    choose('1');
    $('[data-action="increase"]').click();
    choose('5');
    expect($('#res').textContent).toBe('Sin procedimientos marcados aún.');
  });
});

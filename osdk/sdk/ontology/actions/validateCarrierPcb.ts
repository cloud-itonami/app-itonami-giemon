import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCarrierPcb {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boardName: {
      displayName: 'BoardName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drcViolationCount: {
      displayName: 'DrcViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ercViolationCount: {
      displayName: 'ErcViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kicadParityValid: {
      displayName: 'KicadParityValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresOwner: {
      displayName: 'RequiresOwner';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    spicePassed: {
      displayName: 'SpicePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run the fail-closed carrier PCB gate (kotoba.giemon.pcb): canonical ERC, DRC, SPICE privacy cutoff + servo eFuse, KiCad S-expression parity. Fabrication/certification stay requiresOwner.
   */
  export interface Params {
    readonly boardName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drcViolationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly ercViolationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kicadParityValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresOwner?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly spicePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the fail-closed carrier PCB gate (kotoba.giemon.pcb): canonical ERC, DRC, SPICE privacy cutoff + servo eFuse, KiCad S-expression parity. Fabrication/certification stay requiresOwner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCarrierPcb.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCarrierPcb.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the fail-closed carrier PCB gate (kotoba.giemon.pcb): canonical ERC, DRC, SPICE privacy cutoff + servo eFuse, KiCad S-expression parity. Fabrication/certification stay requiresOwner.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boardName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [drcViolationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [ercViolationCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kicadParityValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresOwner]
 * @param {ActionParam.PrimitiveType<"boolean">} [spicePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCarrierPcb extends ActionDefinition<validateCarrierPcb.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCarrierPcb';
    description: 'Run the fail-closed carrier PCB gate (kotoba.giemon.pcb): canonical ERC, DRC, SPICE privacy cutoff + servo eFuse, KiCad S-expression parity. Fabrication/certification stay requiresOwner.';
    displayName: 'Validate Carrier PCB';
    modifiedEntities: {
      PcbValidationReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCarrierPcb.ParamsDefinition;
    rid: 'ri.action.validate-carrier-pcb';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-carrier-pcb';

    signatures: validateCarrierPcb.Signatures;
  };
  apiName: 'validateCarrierPcb';
  type: 'action';
  unsanitizedApiName: 'validate-carrier-pcb';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCarrierPcb: validateCarrierPcb = {
  apiName: 'validateCarrierPcb',
  type: 'action',
  unsanitizedApiName: 'validate-carrier-pcb',
  osdkMetadata: $osdkMetadata,
};

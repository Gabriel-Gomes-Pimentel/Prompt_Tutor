const fs = require('fs');
const path = require('path');

// Referência ao skill_document na raiz, relativo à pasta da API
const SKILL_DOC_PATH = path.join(__dirname, '../../skill_document.md');

function getSkillDocument() {
    if (!fs.existsSync(SKILL_DOC_PATH)) {
        throw new Error('Documento de Skill do Projeto não encontrado. Garanta que skill_document.md exista na pasta raiz.');
    }
    return fs.readFileSync(SKILL_DOC_PATH, 'utf-8');
}

function updateSkillDocument(extraction) {
    let doc = getSkillDocument();
    let updatedElements = 0;

    // Função auxiliar para anexar itens em headings específicos de forma segura
    const appendToSection = (markdown, heading, newItems, bullet = '*') => {
        if (!newItems || newItems.length === 0) return markdown;

        // Encontra o heading exatamente
        const sectionIndex = markdown.indexOf(`## ${heading}`);
        if (sectionIndex === -1 && markdown.indexOf(`### ${heading}`) === -1) {
            console.warn(`[SkillManager] Seção '${heading}' não encontrada no documento.`);
            return markdown;
        }

        // Separa o documento no heading
        const realHeading = markdown.indexOf(`## ${heading}`) !== -1 ? `## ${heading}` : `### ${heading}`;
        const parts = markdown.split(realHeading);

        // Localiza o próximo heading para anexar no FIM da seção atual
        const nextHeadingIndex = parts[1].search(/\n#{2,3} /);

        let sectionContent = parts[1];
        let remainder = '';

        if (nextHeadingIndex !== -1) {
            sectionContent = parts[1].substring(0, nextHeadingIndex);
            remainder = parts[1].substring(nextHeadingIndex);
        }

        // Anexa novos itens
        const newMarkdownItems = newItems.map(item => `${bullet} **[EVOLUÍDO]**: ${item}`).join('\n');
        sectionContent = sectionContent.trimEnd() + '\n' + newMarkdownItems + '\n\n';

        updatedElements += newItems.length;
        return parts[0] + realHeading + sectionContent + remainder;
    };

    // 1. Anexa Requisitos Funcionais
    doc = appendToSection(doc, 'Requisitos Funcionais', extraction.newFunctionalRequirements);

    // 2. Anexa Requisitos Não Funcionais
    doc = appendToSection(doc, 'Requisitos Não Funcionais', extraction.newNonFunctionalRequirements);

    // 3. Anexa Componentes da Visão Lógica
    doc = appendToSection(doc, 'Visão Lógica', extraction.newLogicalComponents);

    // 4. Anexa Decisões Arquiteturais
    doc = appendToSection(doc, 'Decisões Arquiteturais', extraction.newArchitectureDecisions);

    // 5. Anexa desvios detectados à Análise de Riscos Arquiteturais
    doc = appendToSection(doc, 'Análise de Riscos Arquiteturais',
        extraction.detectedDrift.map(drift => `**[DESVIO DETECTADO]**: ${drift}`)
    );

    // 6. Anexa entrada no Log de Evolução
    if (extraction.evolutionLogEntry) {
        doc = appendToSection(doc, 'Log de Evolução da Skill', [extraction.evolutionLogEntry], '*');
    }

    // Salva o documento evoluído
    fs.writeFileSync(SKILL_DOC_PATH, doc, 'utf-8');
    console.log(`[SkillManager] ${updatedElements} atualizações arquiteturais integradas com sucesso.`);
    return true;
}

module.exports = {
    getSkillDocument,
    updateSkillDocument
};
